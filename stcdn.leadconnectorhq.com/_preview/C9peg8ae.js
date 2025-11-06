import {
    d as E,
    c as f,
    a,
    b as r,
    u as l,
    i as n,
    n as b,
    q as g,
    t as s,
    e as h,
    A,
    B as C,
    h as F,
    J as O
} from "./B9OM7hcI.js";
import {
    t as y
} from "./ekdnFpMp.js";
import {
    S
} from "./HCrFgjKg.js";
import {
    a as T
} from "./mwIqEmuT.js";
const U = ["innerHTML"],
    j = ["for"],
    M = {
        key: 0
    },
    N = {
        class: "flex-col"
    },
    w = ["placeholder", "name", "data-q", "data-required", "id"],
    D = {
        key: 2,
        id: "error-container",
        class: "error"
    },
    J = E({
        __name: "TextAreaElement",
        props: {
            kind: {
                type: String
            },
            item: {
                type: Object
            },
            formLabelVisible: {
                type: Boolean
            },
            formLabelAlignment: {
                type: String
            },
            formFieldsValue: {
                type: Object
            },
            errors: {
                type: Object,
                default: () => ({})
            }
        },
        emits: ["addOrUpdateError"],
        setup(e, {
            expose: q,
            emit: v
        }) {
            const t = e,
                V = v,
                d = f(() => t.kind == "survey"),
                c = f(() => t.errors[t.item.tag]),
                L = () => {
                    u()
                },
                k = () => {
                    u()
                },
                u = () => {
                    const i = t.formFieldsValue[t.item.tag];
                    t.item.required && y(i) ? m(t.item.tag, `${t.item.label} is required`) : m(t.item.tag, null)
                },
                x = () => {
                    if (d.value) return;
                    const i = t.formFieldsValue[t.item.tag];
                    t.item.required && y(i) ? m(t.item.tag, `${t.item.label} is required`) : m(t.item.tag, null)
                },
                m = (i, o) => {
                    V("addOrUpdateError", {
                        tag: i,
                        error: o
                    })
                };
            return q({
                validate: x,
                item: t.item
            }), (i, o) => (a(), r("div", {
                class: b(["form-builder--item field-container", {
                    "d-none": e.item.hidden,
                    "form-builder--item-input": l(d)
                }])
            }, [l(d) && e.item.description !== void 0 ? (a(), r("label", {
                key: 0,
                innerHTML: e.item.description,
                class: "item-description"
            }, null, 8, U)) : n("", !0), e.formLabelVisible ? (a(), r("label", {
                key: 1,
                class: b([l(T)(e.item.labelAlignment, e.formLabelAlignment), "field-label"]),
                for: e.item.tag
            }, [g(s(e.item.label) + " ", 1), e.item.required ? (a(), r("span", M, "*")) : n("", !0)], 10, j)) : n("", !0), h("div", N, [A(h("textarea", {
                "onUpdate:modelValue": o[0] || (o[0] = B => e.formFieldsValue[e.item.tag] = B),
                placeholder: !e.formLabelVisible && e.item.required ? e.item.placeholder + "*" : e.item.placeholder,
                name: e.item.tag,
                onInput: L,
                onBlur: k,
                class: "form-control",
                "data-q": e.item.hiddenFieldQueryKey,
                "data-required": e.item.required,
                id: e.item.tag
            }, null, 40, w), [
                [C, e.formFieldsValue[e.item.tag]]
            ]), e.item.shortLabel ? (a(), F(S, {
                key: 0
            }, {
                default: O(() => [g(s(e.item.shortLabel), 1)]),
                _: 1
            })) : n("", !0)]), l(c) ? (a(), r("div", D, s(l(c)), 1)) : n("", !0)], 2))
        }
    });
export {
    J as _
};