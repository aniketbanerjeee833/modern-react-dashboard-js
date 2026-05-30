import { useState } from "react";
import { Mail, Lock, Eye, Calendar, FileUp, AlertCircle, Check, ArrowRight, Loader2 } from "lucide-react";
import { cn } from "../utils";

const FormsPage = ({ addToast }) => {
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", bio: "", role: "", plan: "", tags: [],
    notifications: true, newsletter: false, theme: "light", file: null,
    dob: "", agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const roles = ["Admin", "Editor", "Developer", "Manager", "Viewer"];
  const plans = ["Free", "Starter", "Pro", "Enterprise"];
  const tagOptions = ["React", "TypeScript", "Node.js", "Python", "GraphQL", "AWS"];

  const validate = () => {
    const e = {};
    if (!formData.name) e.name = "Full name is required";
    else if (formData.name.length < 2) e.name = "Name must be at least 2 characters";
    if (!formData.email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = "Enter a valid email";
    if (!formData.password) e.password = "Password is required";
    else if (formData.password.length < 8) e.password = "Password must be 8+ characters";
    if (!formData.role) e.role = "Please select a role";
    if (!formData.agreeTerms) e.agreeTerms = "You must accept the terms";
    return e;
  };

  const handleSubmit = () => {
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      setLoading(true);
      setTimeout(() => { setLoading(false); addToast({ message: "Profile created successfully!", type: "success" }); }, 1200);
    } else {
      addToast({ message: "Please fix the errors below", type: "error" });
    }
  };

  const setField = (key, val) => { setFormData(prev => ({ ...prev, [key]: val })); if (errors[key]) setErrors(prev => ({ ...prev, [key]: undefined })); };

  const toggleTag = (tag) => setField("tags", formData.tags.includes(tag) ? formData.tags.filter(t => t !== tag) : [...formData.tags, tag]);

  const Field = ({ label, error, children, required }) => (
    <div>
      <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">
        {label} {required && <span className="text-red-500 normal-case font-normal">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={11} />{error}</p>}
    </div>
  );

  const inputClass = (error) => cn(
    "w-full px-3.5 py-2.5 text-sm border rounded-xl outline-none transition-all bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400",
    error ? "border-red-300 dark:border-red-700 focus:border-red-400 ring-1 ring-red-200 dark:ring-red-800" : "border-gray-200 dark:border-gray-700 focus:border-orange-400 dark:focus:border-orange-500"
  );

  const pwStrength = formData.password.length === 0 ? 0 : formData.password.length < 6 ? 1 : formData.password.length < 10 ? 2 : formData.password.match(/[A-Z]/) && formData.password.match(/[0-9]/) ? 4 : 3;
  const strengthLabel = ["", "Weak", "Fair", "Good", "Strong"];
  const strengthColor = ["", "bg-red-500", "bg-amber-500", "bg-blue-500", "bg-emerald-500"];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create Profile</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Fill in the details below to create a new user profile.</p>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">Personal Information</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full Name" error={errors.name} required>
            <input value={formData.name} onChange={e => setField("name", e.target.value)} placeholder="Alex Johnson" className={inputClass(errors.name)} />
          </Field>
          <Field label="Email Address" error={errors.email} required>
            <div className="relative">
              <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={formData.email} onChange={e => setField("email", e.target.value)} type="email" placeholder="alex@company.io" className={cn(inputClass(errors.email), "pl-10")} />
            </div>
          </Field>
        </div>

        <Field label="Password" error={errors.password} required>
          <div className="relative">
            <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={formData.password} onChange={e => setField("password", e.target.value)} type={showPassword ? "text" : "password"} placeholder="Min. 8 characters" className={cn(inputClass(errors.password), "pl-10 pr-10")} />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <Eye size={15} />
            </button>
          </div>
          {formData.password && (
            <div className="mt-2">
              <div className="flex gap-1">
                {[1,2,3,4].map(i => <div key={i} className={cn("h-1 flex-1 rounded-full transition-colors", i <= pwStrength ? strengthColor[pwStrength] : "bg-gray-200 dark:bg-gray-700")} />)}
              </div>
              <p className={cn("text-xs mt-1 font-medium", pwStrength <= 1 ? "text-red-500" : pwStrength === 2 ? "text-amber-500" : pwStrength === 3 ? "text-blue-500" : "text-emerald-500")}>{strengthLabel[pwStrength]}</p>
            </div>
          )}
        </Field>

        <Field label="Bio">
          <textarea value={formData.bio} onChange={e => setField("bio", e.target.value)} rows={3} placeholder="Tell us a bit about yourself..." className={cn(inputClass(), "resize-none")} />
          <p className="text-xs text-gray-400 mt-1 text-right">{formData.bio.length}/280</p>
        </Field>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">Role & Plan</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Role" error={errors.role} required>
            <select value={formData.role} onChange={e => setField("role", e.target.value)} className={cn(inputClass(errors.role), "cursor-pointer")}>
              <option value="">Select role...</option>
              {roles.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Subscription Plan">
            <select value={formData.plan} onChange={e => setField("plan", e.target.value)} className={cn(inputClass(), "cursor-pointer")}>
              <option value="">Select plan...</option>
              {plans.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </Field>
        </div>

        <Field label="Date of Birth">
          <div className="relative">
            <Calendar size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="date" value={formData.dob} onChange={e => setField("dob", e.target.value)} className={cn(inputClass(), "pl-10")} />
          </div>
        </Field>

        <Field label="Skills & Technologies">
          <div className="flex flex-wrap gap-2">
            {tagOptions.map(tag => (
              <button key={tag} type="button" onClick={() => toggleTag(tag)}
                className={cn("px-3 py-1.5 rounded-lg text-xs font-medium border transition-all", formData.tags.includes(tag) ? "bg-orange-600 border-orange-600 text-white" : "bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-orange-300 hover:text-orange-600")}>
                {tag}
              </button>
            ))}
          </div>
          {formData.tags.length > 0 && <p className="text-xs text-orange-500 mt-1">{formData.tags.length} selected</p>}
        </Field>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6 space-y-5">
        <h2 className="text-sm font-semibold text-gray-900 dark:text-white border-b border-gray-100 dark:border-gray-800 pb-3">Preferences</h2>

        {[
          { key: "notifications", label: "Push Notifications", desc: "Receive alerts for important activity" },
          { key: "newsletter", label: "Newsletter", desc: "Weekly product updates and tips" },
        ].map(({ key, label, desc }) => (
          <div key={key} className="flex items-center justify-between py-1">
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">{label}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{desc}</p>
            </div>
            <button type="button" onClick={() => setField(key, !formData[key])}
              className={cn("relative inline-flex h-6 w-11 items-center rounded-full transition-colors", formData[key] ? "bg-orange-600" : "bg-gray-200 dark:bg-gray-700")}>
              <span className={cn("inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform", formData[key] ? "translate-x-6" : "translate-x-1")} />
            </button>
          </div>
        ))}

        <div>
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-3">Interface Theme</p>
          <div className="flex gap-2">
            {["light", "dark", "system"].map(t => (
              <button key={t} type="button" onClick={() => setField("theme", t)}
                className={cn("flex-1 py-2.5 text-xs font-medium rounded-xl border transition-all capitalize", formData.theme === t ? "bg-orange-600 border-orange-600 text-white" : "border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-orange-300")}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1.5 uppercase tracking-wide">Profile Photo</label>
          <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl cursor-pointer hover:border-orange-300 dark:hover:border-orange-600 transition-colors group">
            <div className="flex flex-col items-center gap-1">
              <FileUp size={20} className="text-gray-300 group-hover:text-orange-400 transition-colors" />
              <p className="text-xs text-gray-400">{formData.file ? formData.file : "Click to upload or drag & drop"}</p>
              <p className="text-[11px] text-gray-300">PNG, JPG, GIF up to 5MB</p>
            </div>
            <input type="file" className="hidden" onChange={e => setField("file", e.target.files[0]?.name)} />
          </label>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5">
        <label className={cn("flex items-start gap-3 cursor-pointer", errors.agreeTerms ? "text-red-500" : "")}>
          <div className="relative mt-0.5">
            <input type="checkbox" checked={formData.agreeTerms} onChange={e => setField("agreeTerms", e.target.checked)} className="sr-only" />
            <div onClick={() => setField("agreeTerms", !formData.agreeTerms)} className={cn("w-4 h-4 rounded border-2 flex items-center justify-center transition-colors cursor-pointer", formData.agreeTerms ? "bg-orange-600 border-orange-600" : "border-gray-300 dark:border-gray-600")}>
              {formData.agreeTerms && <Check size={10} className="text-white" />}
            </div>
          </div>
          <div>
            <p className="text-sm text-gray-700 dark:text-gray-300">
              I agree to the <span className="text-orange-600 dark:text-orange-400 font-medium underline">Terms of Service</span> and <span className="text-orange-600 dark:text-orange-400 font-medium underline">Privacy Policy</span>
            </p>
            {errors.agreeTerms && <p className="text-xs text-red-500 mt-0.5">{errors.agreeTerms}</p>}
          </div>
        </label>
      </div>

      <div className="flex gap-3">
        <button type="button" onClick={handleSubmit} disabled={loading}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white rounded-xl text-sm font-semibold transition-colors">
          {loading ? <><Loader2 size={16} className="animate-spin" /> Creating profile…</> : <>Create Profile <ArrowRight size={15} /></>}
        </button>
        <button type="button" onClick={() => setFormData({ name: "", email: "", password: "", bio: "", role: "", plan: "", tags: [], notifications: true, newsletter: false, theme: "light", file: null, dob: "", agreeTerms: false })}
          className="px-5 py-3 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          Reset
        </button>
      </div>
    </div>
  );
};

export default FormsPage;
