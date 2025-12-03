import { useState } from "react";

export default function Form() {
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("typing");
  /*
   * 처음부터 state 구조를 완벽하게 가져가려고 하지 않아도 된다! 일단 구현한 다음 최적화를 시도하기:
   *
   * 1. 모순인 state가 있는지 검토 (ex. isSubmitting과 isTyping이 동시에 true일 수는 없다)
   * 2. 다른 state에 이미 담겨있는 정보인지 검토 (ex. isEmpty와 isTyping은 동시에 true일 수 없다. 하나를 통해 다른걸 유추 가능)
   */

  if (status === "success") {
    return <h1>That's right!</h1>;
  }

  async function handleSubmit(e) {
    e.preventDefault(); // HTML 폼의 기본 동작 방지 (페이지 새로고침 X)
    setStatus("submitting"); // `status` state를 "submitting"으로 변경
    try {
      await submitForm(answer);
      setStatus("success"); // 정답이 맞다면 `status` state를 "success"로 변경
    } catch (err) {
      setStatus("typing"); // 다시 제출이 가능하도록 `status` state를 "typing"으로 복원
      setError(err); // 에러 메시지를 표시하기 위해 error state 설정
    }
  }

  function handleTextareaChange(e) {
    setAnswer(e.target.value);
  }

  return (
    <>
      <h2>City quiz</h2>
      <p>
        In which city is there a billboard that turns air into drinkable water?
      </p>
      <form onSubmit={handleSubmit}>
        <textarea
          value={answer}
          onChange={handleTextareaChange}
          disabled={status === "submitting"}
        />
        <br />
        <button disabled={answer.length === 0 || status === "submitting"}>
          Submit
        </button>
        {error !== null && <p className="Error">{error.message}</p>}
      </form>
    </>
  );
}

function submitForm(answer) {
  // 네트워크에 접속하는 상황을 시뮬레이션 (인위적으로 delay 추가)
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      let shouldError = answer.toLowerCase() !== "lima";
      if (shouldError) {
        reject(new Error("Good guess but a wrong answer. Try again!"));
      } else {
        resolve();
      }
    }, 1500);
  });
}
