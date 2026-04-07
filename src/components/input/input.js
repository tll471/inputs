import React, { useRef } from "react";
import "./input.css";

export default function Input() {
  const nameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();

  function handleSubmit() {
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const password = passwordRef.current.value;

    if (!name)
    {
      nameRef.current.focus();
      return;
    }

    if (!email)
    {
      emailRef.current.focus();
      return;
    }

    if (password.length < 6) {
      alert("Пароль должен быть не менее 6 символов");
      return;
    }

    alert(`Имя: ${name} Email: ${email} Пароль: ${password}`);
  }

  return (
    <div className="input">
      <p>Name:</p>
      <input type="text" ref={nameRef} />
      <p>Email:</p>
      <input type="email" ref={emailRef} />
      <p>Password:</p>
      <input type="password" ref={passwordRef} />
      <button onClick={handleSubmit}>Отправить</button>
    </div>
  );
}