import { useState } from "react";

export const FeedbackForm = () => {
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.currentTarget.value);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea value={message} onChange={handleTextChange} />
      <button type="submit">Submit</button>
      <p>The form is {submitted ? "" : "not"} submitted</p>
    </form>
  );
};
