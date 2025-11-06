const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./TextElement.CqrgXvy-.css", "./TextBoxListElement.BbmoZcvv.css", "./TextAreaElement.DhlTBZzY.css", "./OptionElement.CkzrrImk.css", "./authorizeNet.iFOEQlqt.css", "./FormComponent.D9kbqryO.css", "./vue-multiselect.B5exX717.css", "./app.b152jwSz.css"]))) => i.map(i => d[i]);
import {
    d as i,
    a as t,
    b as o,
    e as d,
    q as c,
    h as s,
    i as u,
    m as f,
    p as v
} from "./B9OM7hcI.js";
import {
    u as x
} from "./DFjEOqR1.js";
const I = f(() => v(() =>
        import ("./uBjFnd10.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
        import.meta.url).then(e => e.default || e)),
    b = {
        key: 0,
        class: "form-error"
    },
    E = i({
        __name: "Form",
        props: {
            element: {
                type: Object,
                required: !0
            }
        },
        setup(e) {
            const {
                redirectOnSubmit: a
            } = x(), r = e, m = () => {
                a(r.element)
            };
            return (k, n) => {
                const l = I;
                return t(), o("div", null, [e.element.extra.formId && e.element.extra.formId.value === "none" || e.element.extra.formId.value === "" ? (t(), o("div", b, n[0] || (n[0] = [d("i", {
                    class: "fas fa-exclamation-triangle"
                }, null, -1), c(" Unable to find form ")]))) : e.element.formData ? (t(), s(l, {
                    key: 1,
                    formId: e.element.extra.formId.value,
                    formElementClass: e.element.id,
                    formData: e.element.formData,
                    extra: e.element.extra,
                    timezone: void 0,
                    calendar: void 0,
                    selectedSlot: void 0,
                    event: void 0,
                    stripeToken: void 0,
                    redirect: e.element.extra.action && e.element.extra.action.value === "none",
                    onOnSubmit: m,
                    "funnel-preview": !0
                }, null, 8, ["formId", "formElementClass", "formData", "extra", "redirect"])) : u("", !0)])
            }
        }
    });
export {
    E as
    default
};