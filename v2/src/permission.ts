import { call, current, type Model, load } from "./store";
import { verify } from "./learning";
import { check, exact } from "./corpus";
export async function qualify(
  m: Model,
  kind: "graphic" | "exercise" | "unit",
  id: string,
) {
  const { data: c, lab: w } = m;
  check(current(c));
  if (!m.offline) {
    try {
      const r = await call("qualify", {
        account: c.account,
        epoch: c.epoch,
        edition: w.edition,
        kind,
        id,
      });
      exact(r, "status epoch");
      check(r.status === "available" && r.epoch === c.epoch);
    } catch {
      await load()
        .then((next) => {
          if (next.data.account !== c.account || next.data.epoch !== c.epoch)
            location.reload();
        })
        .catch(() => {});
      throw Error("Accès à vérifier");
    }
  }
  await verify(c, w);
  check(current(c));
}
