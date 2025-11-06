import {
    d as te,
    f as ie,
    c as L,
    r as u,
    bl as O,
    a as o,
    b as r,
    u as a,
    i as s,
    n as f,
    q as v,
    t as g,
    e as n,
    A as q,
    B,
    K as le,
    a6 as F,
    l as ae,
    h as z,
    aw as U,
    aL as ne,
    J as oe,
    k as se,
    aA as $,
    m as re,
    p as me,
    D as ue
} from "./B9OM7hcI.js";
import {
    D as de,
    t as D,
    E as ce
} from "./ekdnFpMp.js";
import {
    C as fe
} from "./65dpyqit.js";
import {
    S as ve
} from "./HCrFgjKg.js";
import {
    _ as ge
} from "./cm-iVpCL.js";
import {
    a as ye
} from "./mwIqEmuT.js";
import "./DsyfCw_n.js";
import "./cU-0lJ0a.js";
const he = re(() => me(() =>
        import ("./DndcbSaU.js"), [],
        import.meta.url).then(l => l.default || l)),
    pe = ["innerHTML"],
    ke = ["for"],
    Ee = {
        key: 0
    },
    be = {
        class: "flex-col"
    },
    Ve = ["placeholder", "name", "data-q", "data-required", "id"],
    Ce = {
        class: "flex"
    },
    Se = {
        key: 1,
        class: "verified-text"
    },
    Te = ["src"],
    xe = {
        key: 2,
        class: "verification-container"
    },
    Le = {
        key: 2,
        class: "recaptcha-container recaptch-top-margin"
    },
    Fe = {
        key: 0
    },
    Ie = {
        key: 3,
        id: "error-container",
        class: "error"
    },
    Re = {
        key: 4,
        id: "error-container",
        class: "error"
    },
    ze = te({
        __name: "EmailElement",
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
            layoutType: {
                type: [Number, Boolean]
            },
            checkFullWidthPosition: {
                type: Boolean
            },
            fontSize: {
                type: [Number, String]
            },
            locationId: {
                type: String
            },
            mediumId: {
                type: String
            },
            errors: {
                type: Object,
                default: () => ({})
            }
        },
        emits: ["addOrUpdateError", "isSlideMovable", "verifyEmail", "updateToken"],
        setup(l, {
            expose: H,
            emit: K
        }) {
            const N = ue(),
                {
                    t: I
                } = ie(),
                e = l,
                V = K,
                C = L(() => e.kind == "survey" || e.kind == "quiz"),
                P = L(() => e.errors[e.item.tag]),
                h = u(!1),
                p = u(!1),
                y = u(),
                S = u(""),
                W = i => {
                    if (!i) {
                        S.value = "Verification failed! Please try again";
                        return
                    }
                    S.value = "", y.value = i
                },
                Y = i => {
                    C.value && V("isSlideMovable", i)
                },
                j = () => {
                    w()
                },
                G = () => {
                    w()
                },
                w = () => {
                    const i = e.formFieldsValue[e.item.tag];
                    e.item.required && D(i) ? m(e.item.tag, I("email_error")) : m(e.item.tag, null)
                },
                J = () => {
                    var t;
                    if (C.value) return;
                    const i = e.formFieldsValue[e.item.tag];
                    if (e.item.required && D(i)) m(e.item.tag, I("email_error"));
                    else {
                        if (!ce(i)) {
                            m(e.item.tag, I("guest_email_invalid_error"));
                            return
                        }
                        if (e.item.enableValidateEmail && !((t = e.item) != null && t.hidden) && !T.value && i) {
                            m(e.item.tag, "Email is not verified!");
                            return
                        }
                        m(e.item.tag, null)
                    }
                },
                k = u(""),
                c = u(null),
                R = u(null),
                E = u(!1),
                T = u(!1),
                Q = L(() => e.item.enableValidateEmail && de(e.formFieldsValue[e.item.tag])),
                X = i => {
                    const t = (i == null ? void 0 : i.first_name) || "",
                        d = (i == null ? void 0 : i.last_name) || "";
                    return !(i != null && i.full_name) && !t && !d ? "" : (i == null ? void 0 : i.full_name) || t + (t && d ? " " : "") + d
                },
                Z = () => {
                    h.value = !0;
                    const i = {
                        locationId: e.locationId,
                        email: e.formFieldsValue[e.item.tag],
                        type: e.kind,
                        captchaToken: y.value,
                        mediumId: e.mediumId,
                        name: X(e.formFieldsValue)
                    };
                    $fetch(`${N.public.FORMS_SERVICE_URL}/forms/verify-email`, {
                        method: "POST",
                        body: i
                    }).then(t => {
                        h.value = !1, R.value = t.token, c.value = null, E.value = !0, m(e.item.tag, null), M()
                    }).catch(t => {
                        h.value = !1, A(t)
                    })
                },
                _ = () => {
                    const i = {
                        locationId: e.locationId,
                        email: e.formFieldsValue[e.item.tag],
                        type: e.kind,
                        token: R.value,
                        otp: k.value,
                        captchaToken: y.value,
                        mediumId: e.mediumId
                    };
                    $fetch(`${N.public.FORMS_SERVICE_URL}/forms/verify-email`, {
                        method: "POST",
                        body: i
                    }).then(t => {
                        t != null && t.ok && (c.value = null, T.value = !0, E.value = !1, m(e.item.tag, null), M(), V("verifyEmail", "Yes"), V("updateToken", {
                            value: R.value,
                            type: "email",
                            id: "email"
                        }))
                    }).catch(t => {
                        A(t)
                    })
                },
                A = i => {
                    var t, d;
                    i.status === 400 && (y.value = void 0, p.value = !1), [429].includes(i.status) ? (p.value = !0, m(e.item.tag, $.CAPTCHA_RETRY)) : m(e.item.tag, ((t = i.data) == null ? void 0 : t.message) || i.data), C.value && ([429].includes(i.status) ? (p.value = !0, c.value = $.CAPTCHA_RETRY) : c.value = ((d = i.data) == null ? void 0 : d.message) || i.data), console.error(i)
                },
                M = () => {
                    y.value = void 0, p.value = !1
                },
                ee = () => {
                    e.formFieldsValue[e.item.tag] = "", k.value = "", E.value = !1, m(e.item.tag, null), c.value = null
                },
                m = (i, t) => {
                    V("addOrUpdateError", {
                        tag: i,
                        error: t
                    })
                },
                b = L(() => [O.ONE_COLUMN, O.TWO_COLUMN, O.SINGLE_LINE].includes(e.layoutType) ? e.item.fieldWidthPercentage ? e.item.fieldWidthPercentage <= 50 : !0 : e.layoutType === !0 && e.checkFullWidthPosition);
            return H({
                validate: J,
                item: e.item
            }), (i, t) => {
                const d = he;
                return o(), r("div", {
                    class: f(["form-builder--item field-container", {
                        "d-none": l.item.hidden,
                        "form-builder--item-input": l.kind === "survey"
                    }])
                }, [a(C) && l.item.description !== void 0 ? (o(), r("label", {
                    key: 0,
                    innerHTML: l.item.description,
                    class: "item-description",
                    style: {
                        display: "block"
                    }
                }, null, 8, pe)) : s("", !0), l.formLabelVisible ? (o(), r("label", {
                    key: 1,
                    class: f(a(ye)(l.item.labelAlignment, l.formLabelAlignment)),
                    for: l.item.tag
                }, [v(g(l.item.label) + " ", 1), l.item.required ? (o(), r("span", Ee, "*")) : s("", !0)], 10, ke)) : s("", !0), n("div", be, [!a(E) && !a(T) ? (o(), r("div", {
                    key: 0,
                    class: f(["email-input", a(b) ? "block" : "flex"])
                }, [q(n("input", {
                    "onUpdate:modelValue": t[0] || (t[0] = x => l.formFieldsValue[l.item.tag] = x),
                    placeholder: !l.formLabelVisible && l.item.required ? l.item.placeholder + "*" : l.item.placeholder,
                    name: l.item.tag,
                    onKeydown: t[1] || (t[1] = le(F(x => Y({}), ["prevent"]), ["enter"])),
                    onInput: j,
                    onBlur: G,
                    type: "email",
                    class: "form-control",
                    "data-q": l.item.hiddenFieldQueryKey,
                    "data-required": l.item.required,
                    id: l.item.tag
                }, null, 40, Ve), [
                    [B, l.formFieldsValue[l.item.tag]]
                ]), a(Q) ? (o(), r("button", {
                    key: 0,
                    onClick: F(Z, ["prevent"]),
                    class: f(["preview-common-btn", a(b) ? "mt-3" : ""]),
                    style: ae({
                        fontSize: `${l.fontSize}px`
                    })
                }, [n("div", Ce, [a(h) ? (o(), z(ge, {
                    key: 0,
                    style: {
                        "padding-right": "5px",
                        "padding-top": "2px",
                        "margin-left": "-16px"
                    },
                    loading: a(h),
                    color: "#188bf6",
                    size: "15px"
                }, null, 8, ["loading"])) : s("", !0), t[4] || (t[4] = n("div", null, "Verify Email", -1))])], 6)) : s("", !0)], 2)) : s("", !0), a(T) ? (o(), r("div", Se, [n("img", {
                    src: a(fe),
                    height: "18",
                    width: "18",
                    alt: "verified",
                    class: "mr-3"
                }, null, 8, Te), n("span", null, [t[5] || (t[5] = v(" Your email ")), n("b", null, g(l.formFieldsValue[l.item.tag]), 1), t[6] || (t[6] = v(" has been successfully verified."))])])) : s("", !0), a(E) ? (o(), r("div", xe, [n("p", null, [t[7] || (t[7] = v(" Your verification code has been sent to ")), n("b", null, g(l.formFieldsValue[l.item.tag]), 1), t[8] || (t[8] = v(". ")), t[9] || (t[9] = n("br", null, null, -1)), t[10] || (t[10] = v("Kindly review your email inbox and insert the code below to complete the verification process. "))]), n("div", {
                    class: f(["email-input mt-3", a(b) || a(U)() ? "block" : "flex"])
                }, [q(n("input", {
                    type: "text",
                    "onUpdate:modelValue": t[2] || (t[2] = x => ne(k) ? k.value = x : null),
                    maxlength: "6",
                    class: "otp",
                    placeholder: "Enter OTP"
                }, null, 512), [
                    [B, a(k)]
                ]), n("div", {
                    class: f(a(b) || a(U)() ? "mt-3 block" : "flex")
                }, [n("button", {
                    onClick: F(_, ["prevent"]),
                    class: f(["confirm-btn", a(b) ? "mb-3" : ""])
                }, " Confirm Code ", 2), n("button", {
                    onClick: F(ee, ["prevent"]),
                    class: "reset-btn"
                }, " Edit Email ")], 2)], 2)])) : s("", !0), l.item.shortLabel ? (o(), z(ve, {
                    key: 3
                }, {
                    default: oe(() => [v(g(l.item.shortLabel), 1)]),
                    _: 1
                })) : s("", !0)]), a(p) ? (o(), r("section", Le, [se(d, {
                    onExpired: t[3] || (t[3] = () => y.value = ""),
                    onVerify: W
                }), a(S) ? (o(), r("p", Fe, g(a(S)), 1)) : s("", !0)])) : s("", !0), a(P) ? (o(), r("div", Ie, g(a(P)), 1)) : s("", !0), a(c) ? (o(), r("div", Re, g(a(c)), 1)) : s("", !0)], 2)
            }
        }
    });
export {
    ze as
    default
};