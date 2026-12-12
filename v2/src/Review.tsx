import { Back, Button, Cover, Group, Icon, Meta, Notice, Row } from "./ui";
import { label, type Study } from "./study";
import { canOpen, type Attempt } from "./domain";
import { enter } from "./motion";

export function Review({
  study: s,
  history,
  rate,
  hints,
  remember,
}: {
  hints: number[];
  remember: (id: number) => void;
  study: Study;
  history: Attempt[];
  rate: (a: Attempt, r: NonNullable<Attempt["result"]>) => void;
}) {
  const { nav: n, data: c } = s,
    l = c.lesson;
  const { sf, attempt: a } = n.page;
  const hint = !!a && hints.includes(a.id);
  const reveal = () => {
    if (a) n.go({ sf: 18, attempt: { ...a, help: hint || a.help } }, "M10");
  };
  const read = () => n.go({ sf: 5, kind: "course", part: 2 });
  if (!canOpen(c, "recall", 2))
    return (
      <>
        <h1>Révisions</h1>
        <Notice title="Activité indisponible">
          Aucune question autorisée pour cette version.
        </Notice>
        <Button id="session" run={() => n.go({ sf: 4 })}>
          Voir la séance
        </Button>
      </>
    );
  if (sf === 16 || !a)
    return (
      <>
        <div className="title">
          <div className="cap">
            {c.modules.find((m) => m.id === l.id.module)?.title}
          </div>
          <h1>Révisions</h1>
        </div>
        <div className="feature">
          <Cover num={1} />
          <div>
            <div className="cap">Suggestion</div>
            <h2>Les distinctions</h2>
            <Meta>
              {history.length
                ? "Vous pouvez reprendre le rappel ou relire le passage."
                : "Un indice vous a aidé au dernier rappel. Essayez cette fois de mémoire."}
            </Meta>
            <Button id="begin" cls="primary" run={s.start}>
              Commencer
            </Button>
          </div>
        </div>
        <Group title="Choisir une activité">
          <Row
            id="recall"
            icon="cards"
            desc="Séance 04 · Rappel de mémoire"
            run={s.start}
          >
            Rappel libre
          </Row>
          <Meta>Les autres activités ne sont pas encore disponibles.</Meta>
        </Group>
        {history.length > 0 && (
          <Group title="Dans cette session">
            {history.map((t) => (
              <Row
                key={t.id}
                id={"attempt" + t.id}
                icon="time"
                desc={
                  "v" +
                  t.version +
                  (t.help ? " · Indice utilisé" : " · Sans indice")
                }
                run={() => n.go({ sf: 19, attempt: t })}
              >
                {t.result}
              </Row>
            ))}
          </Group>
        )}
      </>
    );
  const logged = history.find((t) => t.id === a.id);
  if (logged && sf !== 19)
    return (
      <>
        <Back run={() => n.tab(16, true)} />
        <div className="title">
          <div className="cap">{label(c)}</div>
          <h1>{l.question}</h1>
        </div>
        <Notice title="Tentative terminée">
          {logged.result}
          {logged.help ? " · Indice utilisé" : ""}
        </Notice>
        <Button id="result" run={() => n.go({ sf: 19, attempt: logged })}>
          Revoir le bilan
        </Button>
      </>
    );
  if (sf === 19)
    return (
      <>
        <Back run={() => n.tab(16, true)} />
        <div className="title">
          <div className="cap">{label(c)}</div>
          <h1>Bilan</h1>
        </div>
        <Notice title="Rappel libre" icon="cards">
          {logged?.result === "Non évalué"
            ? "Non évalué"
            : "Auto-évaluation · " + logged?.result}
          {logged?.help ? " · Indice utilisé" : ""}
        </Notice>
        <Group title="Pour poursuivre">
          <Row
            id="relire"
            run={read}
            icon="book"
            desc="Revenir au cours sans changer la tentative"
          >
            Relire la distinction
          </Row>
          <Row
            id="again"
            run={s.start}
            icon="cards"
            desc="Nouvelle tentative indépendante"
          >
            Recommencer
          </Row>
        </Group>
        <Button id="return-study" run={() => n.tab(2)}>
          Retour aux cours
        </Button>
      </>
    );
  if (sf === 17)
    return (
      <>
        <Button id="back" cls="back" icon="back" run={n.back}>
          Quitter la question
        </Button>
        <div className="practice">
          <div className="cap">
            <Icon name="cards" />
            Rappel libre · Séance 04
          </div>
          <h1>{l.question}</h1>
          <Meta>
            Formulez votre réponse de mémoire, puis comparez-la à celle du
            cours.
          </Meta>
          {hint || a.help ? (
            <Notice title="Indice utilisé" icon="time">
              {l.hint}
            </Notice>
          ) : (
            <Button
              id="hint"
              icon="lens"
              run={() => {
                remember(a!.id);
                enter(document.querySelector(".practice"), "M20");
              }}
            >
              Un indice
            </Button>
          )}
          <div className="actions">
            <Button id="reveal" cls="primary" run={reveal}>
              Révéler la réponse
            </Button>
            <Button
              id="skip"
              run={() => rate({ ...a, help: hint || a.help }, "Non évalué")}
            >
              Passer
            </Button>
          </div>
        </div>
        <Meta>Méthodologie d’étude · Activité issue du cours v{l.version}</Meta>
      </>
    );
  return (
    <>
      <Back run={n.back} />
      <div className="title">
        <div className="cap">
          Rappel libre · {a.help ? "Avec indice" : "Sans indice demandé"}
        </div>
        <h1>Comparez votre réponse</h1>
      </div>
      <div className="answer">
        <div className="cap">Référence du cours</div>
        <p className="lead">{l.definition}</p>
        <Meta>
          Cherchez le sens et les distinctions, même si les mots diffèrent.
        </Meta>
        <Button id="read" icon="book" run={read}>
          Lire le passage
        </Button>
      </div>
      <Group title="Votre appréciation">
        <div className="actions">
          {(["Retrouvé", "En partie", "À revoir", "Non évalué"] as const).map(
            (r, i) => (
              <Button
                id={"grade" + i}
                key={r}
                icon={(["tick", "cards", "flag", undefined] as const)[i]}
                run={() => rate(a, r)}
              >
                {i === 3 ? "Sans avis" : r}
              </Button>
            ),
          )}
        </div>
      </Group>
    </>
  );
}
