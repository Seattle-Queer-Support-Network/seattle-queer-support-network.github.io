import { EVENT_ACCESS_KEY, BaseForm } from "./FormUtils";

export default function EventForm() {
  return (
    <BaseForm access_key={EVENT_ACCESS_KEY} formName={"Submit Event Form"}>
      <div>
        <legend className="fieldset-legend  flex flex-col items-center m-1">
          Event Time *
        </legend>
        <label className="p-2" htmlFor="startTime">
          Start Time
        </label>
        <input
          className="p-2"
          type="time"
          id="startTime"
          name="startTime"
          required
        />
        <label htmlFor="endTime" className="p-2">
          End Time
        </label>
        <input
          className="p-2"
          type="time"
          id="endTime"
          name="endTime"
          required
        />
      </div>

      <div>
        <label
          className="fieldset-legend flex flex-col items-center m-1"
          htmlFor="location"
        >
          Event Location *
        </label>
        <input
          type="text"
          className="input w-full"
          placeholder="Type here"
          name="location"
          id="location"
          required
          maxLength={30}
        />
      </div>

      <div>
        <label
          className="fieldset-legend flex flex-col items-center m-1"
          htmlFor="description"
        >
          Event Description *
        </label>
        <textarea
          className="textarea h-50 w-full lg:min-w-100 md:min-w-100"
          placeholder="..."
          name="description"
          id="description"
          required
          maxLength={300}
        ></textarea>
      </div>
    </BaseForm>
  );
}
