import { useState } from "react";

export default function FeedbackForm() {
  const [text, setText] = useState("");
  /*
   * const [isSending, setIsSending] = useState(false);
   * const [isSent, setIsSent] = useState(false);
   *
   * isSending과 isSent는 동시에 true일 수 없는(contradicting) state이므로,
   * `setIsSending`과 `setIsSent` 두 세터는 반드시 함께 호출되어야 하지만 이러면 실수의 여지가 있다 (하나만 호출한다던지..)
   *
   * { typing(초기값), sending, sent } 세가지 상태를 가질 수 있는 `status` 라는 하나의 state로 통일해주는게 좋다!
   */
  const [status, setStatus] = useState("typing");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    await sendMessage(text);
    setStatus("sent");
  }

  const isSending = status === "sending";
  const isSent = status === "sent";

  if (isSent) {
    return <h1>Thanks for feedback!</h1>;
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>How was your stay at The Prancing Pony?</p>
      <textarea
        disabled={isSending}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <br />
      <button disabled={isSending} type="submit">
        Send
      </button>
      {isSending && <p>Sending...</p>}
    </form>
  );
}

// Pretend to send a message.
function sendMessage(text) {
  return new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });
}
