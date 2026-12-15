import { CONTACT_ACCESS_KEY, BaseForm } from "./FormUtils";

export default function ContactForm() {
  return (
    <BaseForm access_key={CONTACT_ACCESS_KEY} formName={"Contact Form"}>
      <div>
        <label
          className="fieldset-legend flex flex-col items-center m-1"
          htmlFor="message"
        >
          Message *
        </label>
        <textarea
          className="textarea h-50 w-full lg:min-w-100 md:min-w-100"
          placeholder="..."
          name="message"
          id="message"
          required
          maxLength={300}
        ></textarea>
      </div>
    </BaseForm>
  );
}
