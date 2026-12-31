import { FeedbackForm } from "./FeedbackForm/feedback-form";
import { Panel } from "./Panel/panel";

export const App = () => {
  return (
    <div>
      <Panel
        heading="Feedback Form"
        containerStyle={{
          backgroundColor: "green",
          padding: "24px",
          borderRadius: "14px",
        }}
      >
        <FeedbackForm />
      </Panel>
    </div>
  );
};
