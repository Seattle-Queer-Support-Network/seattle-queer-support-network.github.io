import { GROUP_LEAD_ACCESS_KEY, BaseForm } from "./FormUtils";

export default function GroupLeadForm() {
  return (
    <BaseForm access_key={GROUP_LEAD_ACCESS_KEY} formName={"Group Lead Form"}>
      <div>
        <label
          className="fieldset-legend flex flex-col items-center m-1"
          htmlFor="what"
        >
          What type of group do you wish to start? *
        </label>
        <textarea
          className="textarea h-50 w-full lg:min-w-100 md:min-w-100"
          placeholder="..."
          name="what"
          id="what"
          required
          maxLength={300}
        ></textarea>
      </div>

      <div>
        <label
          className="fieldset-legend flex flex-col items-center m-1"
          htmlFor="why"
        >
          Why do you want to work with us? *
        </label>
        <textarea
          className="textarea h-50 w-full lg:min-w-100 md:min-w-100"
          placeholder="..."
          name="why"
          id="why"
          required
          maxLength={300}
        ></textarea>
      </div>

      <div>
        <label
          className="fieldset-legend flex flex-col items-center m-1"
          htmlFor="experiance"
        >
          What is your experience running groups? *
        </label>
        <textarea
          className="textarea h-50 w-full lg:min-w-100 md:min-w-100"
          placeholder="..."
          name="experience"
          id="experiance"
          required
          maxLength={300}
        ></textarea>
      </div>
    </BaseForm>
  );
}
