import { call, current, type Model, load } from "./store";
import { verify } from "./learning";
import { byAnchor, ref, check, exact } from "./corpus";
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

export async function requireDelivery(m: Model, id: string) {
  const c = m.data,
    h = byAnchor(c, id);
  check(h && h.e.id.professor === "T" && current(c));
  if (!m.offline) {
    const r = await call("permit", {
      account: c.account,
      epoch: c.epoch,
      edition: ref(h.e, "course"),
      kind: h.r.kind,
      id,
    });
    exact(r, "status epoch");
    check(r.status === "available" && r.epoch === c.epoch);
  }
  check(current(c));
}
