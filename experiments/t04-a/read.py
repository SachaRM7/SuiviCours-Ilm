"""Small text reader for the demo. Uses only the current admissible projection."""

from demo import demo


def render(publication):
    supports = publication["supports"]

    def bodies(name):
        return [part["result"] for part in supports.get(name, {}).get("parts", [])]

    print("# Le rectangle · séance fictive")
    print(
        "\nÉdition partielle. Un passage indépendant comportant une exception inaudible est isolé."
    )
    print("Les supports ci-dessous proviennent du simulateur local.\n")
    print("## Cours du professeur · transcription corrigée")
    for result in bodies("course"):
        body = result["body"]
        print("\n###", body["title"])
        if result["source_status"] == "reported_unverified":
            print("\n*Propos rapportés, sans vérification de la source externe.*")
        print("\n" + body["body"])
    print("\n## Supports dérivés du cours")
    for result in bodies("summary"):
        print("\n**Synthèse**\n\n" + result["body"]["abstract"])
    for result in bodies("sheet"):
        print("\n**" + result["body"]["cue"] + "**\n\n" + result["body"]["recall"])
    for result in bodies("vocabulary"):
        body = result["body"]
        print("\n**Vocabulaire** · " + body["ar"] + " — " + body["fr"])
    for result in bodies("graphic"):
        print(
            "\n**Alternative textuelle au diagramme proposé**\n\n"
            + result["body"]["alt"]
        )
    print("\n## Applications ajoutées par l’IA simulée")
    for result in bodies("exercise"):
        body = result["body"]
        print("\n" + body["question"] + "\n\n**Réponse** · " + body["answer"])
        print("\n**Critères** · " + ", ".join(body["criteria"]))
    for result in bodies("extension"):
        print("\n**Autre exemple calculé** · " + result["body"]["example"])


if __name__ == "__main__":
    render(demo()[0])
