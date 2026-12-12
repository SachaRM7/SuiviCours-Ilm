"""Port réduit de Reader.tsx / Arabic (P10-C d2062b0), sans WebView."""
import re
from PyQt5.QtCore import Qt, QTimer, QEvent, QPointF
from PyQt5.QtGui import (QColor, QFont, QFontDatabase, QTextBlockFormat,
                         QTextCharFormat, QTextCursor, QTextDocument, QPainter)
from PyQt5.QtSvg import QSvgWidget
from PyQt5.QtWidgets import (QApplication, QHBoxLayout, QLabel, QPushButton,
                             QScrollArea, QVBoxLayout, QWidget)
from isolation import ROOT, Session, arm, seal

ATLAS = ROOT / 'atlas'
ROLES = dict(re.findall(r'--p-(\w+):(#[a-f0-9]+)', (ATLAS/'roles.css').read_text()))
SIZES = (18, 20, 24, 30, 40)


def font(family, px, bold=False):
    f = QFont(family)
    f.setPixelSize(round(px))
    f.setBold(bold)
    return f


class Article(QWidget):
    """Document dessiné, sans édition, liens, sélection ni presse-papiers."""
    def __init__(self):
        super().__init__()
        self.arabic = []
        self.doc = QTextDocument(self)
        self.doc.setUndoRedoEnabled(False)
        self.doc.setDocumentMargin(0)
        self.setMaximumWidth(674)  # --reader
        self.setAccessibleName('Passage')

    def paintEvent(self, event):
        painter = QPainter(self)
        self.doc.drawContents(painter)
        for block in self.arabic:
            rect = self.doc.documentLayout().blockBoundingRect(block)
            painter.fillRect(self.width()-3, round(rect.top())+6, 3,
                             round(rect.height())-10, QColor(ROLES['clay']))

    def resizeEvent(self, event):
        self.reflow()

    def reflow(self):
        self.doc.setTextWidth(self.width())
        self.setFixedHeight(round(self.doc.size().height()) + 8)

    def compose(self, course, index, size):
        self.arabic.clear()
        self.doc.clear()
        cursor = QTextCursor(self.doc)
        parts = course['parts']
        part = parts[index]

        def run(text, family, px, color, bold=False):
            style = QTextCharFormat()
            style.setFont(font(family, px, bold))
            style.setForeground(QColor(ROLES[color]))
            cursor.insertText(text, style)

        def block(gap, leading=120, rtl=False):
            fmt = QTextBlockFormat()
            fmt.setTopMargin(gap)
            fmt.setLineHeight(leading, QTextBlockFormat.ProportionalHeight)
            fmt.setLayoutDirection(Qt.RightToLeft if rtl else Qt.LeftToRight)
            fmt.setAlignment(Qt.AlignRight | Qt.AlignAbsolute if rtl else Qt.AlignLeft)
            if rtl:
                fmt.setRightMargin(20)
            cursor.insertBlock(fmt)

        run(f"PARTIE  0{index+1}  /  0{len(parts)}     ·     {course['title'].upper()}",
            sans, 14, 'petrol', True)
        block(4)
        run(course['credit'] + '   ·   ' + course['limits'], sans, 14, 'slate')
        block(12)
        run(part['title'], serif, 46, 'ink', True)
        for i, text in enumerate(part['body']):
            if i in part['arabic']:
                block(16, 130, True)
                self.arabic.append(cursor.block())
                run(text, arab, size * 1.38 * 1.15, 'petrol')
            elif i in part['headings']:
                block(26)
                run(text, serif, size * 1.3, 'ink', True)
            else:
                block(14, 135)
                # Bilingual + Arabic de C, isolat RTL pour chaque séquence.
                for j, piece in enumerate(re.split(r'([\u0600-\u06ff]+)', text)):
                    if j % 2:
                        run('\u2067' + piece + '\u2069', arab, size * 1.38, 'ink')
                    else:
                        run(piece, serif, size, 'ink')
        block(22)
        run('Fin de partie   ·   v' + str(course['revision']), sans, 14, 'slate')
        self.reflow()
        self.update()


class Reader(QWidget):
    def __init__(self, session):
        super().__init__()
        self.session = session
        self.course = None
        self.index, self.scale = 0, 1
        self.positions = {}
        self.setWindowTitle('ATLAS · P-F · Lecture fictive')
        self.resize(984, 820)
        self.setMinimumSize(720, 400)
        layout = QVBoxLayout(self)
        layout.setContentsMargins(26, 16, 26, 12)
        bar = QHBoxLayout()
        layout.addLayout(bar)
        sign = QSvgWidget()
        sign.load((ATLAS/'signe.svg').read_bytes().replace(b'currentColor', b'#12616a'))
        sign.setFixedSize(34, 34)
        bar.addWidget(sign)
        bar.addWidget(QLabel(' ATLAS    /    Fictif · v1'), 1)

        def button(row, text, action):
            widget = QPushButton(text)
            widget.clicked.connect(action)
            row.addWidget(widget)
            return widget

        self.minus = button(bar, 'A −', lambda: self.zoom(-1))
        self.sizeLabel = QLabel('20 px')
        bar.addWidget(self.sizeLabel)
        self.plus = button(bar, 'A +', lambda: self.zoom(1))
        button(bar, 'Fermer  ×', self.close)
        self.view = QScrollArea()
        self.view.setWidgetResizable(True)
        self.view.setAlignment(Qt.AlignHCenter)
        self.view.setFrameShape(QScrollArea.NoFrame)
        self.view.installEventFilter(self)
        self.view.setFocusPolicy(Qt.StrongFocus)
        self.article = Article()
        self.view.setWidget(self.article)
        self.view.setViewportMargins(6, 20, 6, 14)
        self.welcome = QLabel("Lecture isolée\n\nUne séance fictive en français et en arabe.\n"
                              "Quitter la fenêtre ferme la séance.")
        self.welcome.setAlignment(Qt.AlignCenter)
        self.welcome.setFont(font(serif, 23))
        layout.addWidget(self.welcome, 1)
        self.start = button(layout, 'Ouvrir le cours fictif', self.open_course)
        self.start.setObjectName('primary')
        layout.addWidget(self.view, 1)
        nav = QHBoxLayout()
        layout.addLayout(nav)
        self.prev = button(nav, 'Précédent', lambda: self.jump(self.index-1))
        self.location = QLabel()
        self.location.setAlignment(Qt.AlignCenter)
        nav.addWidget(self.location, 1)
        self.next = button(nav, 'Partie suivante', lambda: self.jump(self.index+1))
        self.next.setObjectName('primary')
        for widget in self.controls():
            widget.hide()
        self.timer = QTimer(self)
        self.timer.timeout.connect(self.check)
        self.timer.start(250)

    def controls(self):
        return self.view, self.minus, self.plus, self.sizeLabel, self.prev, self.location, self.next

    def check(self):
        if not self.session.valid():
            self.close()
            return False
        return True

    def open_course(self):
        if not self.check() or self.course:
            return
        try:
            self.course = self.session.request('read', 'A')
        except Exception:
            self.close()
            return
        self.welcome.hide()
        self.start.hide()
        for widget in self.controls():
            widget.show()
        self.layout().activate()
        self.jump(0)

    def jump(self, index):
        if not self.check() or not 0 <= index < len(self.course['parts']):
            return
        scroll = self.view.verticalScrollBar()
        doc = self.article.doc
        layout = doc.documentLayout()
        if not doc.isEmpty():
            y = scroll.value()
            block = doc.findBlock(layout.hitTest(QPointF(1, y), Qt.FuzzyHit))
            rect = layout.blockBoundingRect(block)
            self.positions[self.index] = (block.blockNumber(),
                                          (y - rect.top()) / max(1, rect.height()))
        self.index = index
        count = len(self.course['parts'])
        self.prev.setEnabled(index > 0)
        self.next.setEnabled(index+1 < count)
        self.location.setText(f'Partie {index+1} sur {count}')
        self.article.compose(self.course, index, SIZES[self.scale])
        number, offset = self.positions.get(index, (0, 0))
        rect = layout.blockBoundingRect(doc.findBlockByNumber(number))
        scroll.setValue(round(rect.top() + offset * rect.height()))
        self.view.setFocus()

    def zoom(self, delta):
        if not 0 <= self.scale+delta < len(SIZES):
            return
        self.scale += delta
        self.sizeLabel.setText(f'{SIZES[self.scale]} px')
        self.plus.setEnabled(self.scale < len(SIZES)-1)
        self.minus.setEnabled(self.scale > 0)
        self.jump(self.index)

    def eventFilter(self, obj, event):
        if event.type() == QEvent.KeyPress and event.key() in (Qt.Key_Left, Qt.Key_Right):
            self.keyPressEvent(event)
            return True
        return super().eventFilter(obj, event)

    def keyPressEvent(self, event):
        key = event.key()
        if key == Qt.Key_Escape:
            self.close()
        elif self.course and key in (Qt.Key_Plus, Qt.Key_Minus, Qt.Key_Equal):
            self.zoom(-1 if key == Qt.Key_Minus else 1)
        elif self.course and key in (Qt.Key_Left, Qt.Key_Right):
            self.jump(self.index + (1 if key == Qt.Key_Right else -1))
        else:
            super().keyPressEvent(event)

    def event(self, event):
        if event.type() == QEvent.WindowDeactivate and self.course:
            self.close()
        return super().event(event)

    def closeEvent(self, event):
        self.session.close()
        self.timer.stop()
        self.article.arabic.clear()
        self.article.doc.clear()
        self.course = None
        self.positions.clear()
        super().closeEvent(event)


def create():
    global sans, serif, arab
    app = QApplication([])
    app.setQuitOnLastWindowClosed(True)
    sans, serif, arab = [
        QFontDatabase.applicationFontFamilies(
            QFontDatabase.addApplicationFontFromData((ATLAS/(name+'.woff2')).read_bytes()))[0]
        for name in ('dm-sans', 'source-serif-4', 'noto-naskh-arabic')]
    app.setFont(font(sans, 16))
    app.setStyleSheet('''
        QWidget {background:%(ivory)s; color:%(ink)s}
        QScrollBar:vertical {width:6px; background:%(ivory)s}
        QScrollBar::handle:vertical {min-height:36px; border-radius:3px; background:%(petrol)s}
        QScrollBar::add-line:vertical, QScrollBar::sub-line:vertical {height:0}
        QScrollBar::add-page:vertical, QScrollBar::sub-page:vertical {background:%(mist)s}
        QScrollArea {border-top:1px solid %(line)s; border-bottom:1px solid %(line)s}
        QPushButton {border:2px solid transparent; border-radius:12px;
                     min-height:42px; min-width:44px; padding:0 10px; color:%(petrol)s}
        QPushButton:hover {background:%(mist)s}
        QPushButton#primary:enabled {background:%(petrol)s; color:white}
        QPushButton:disabled {color:%(slate)s}
        QPushButton:focus {border:2px solid %(clay)s}
    ''' % ROLES)
    window = Reader(Session('lecteur'))
    window.show()
    window.start.setFocus()
    app.processEvents()
    seal()
    arm()
    return app, window
