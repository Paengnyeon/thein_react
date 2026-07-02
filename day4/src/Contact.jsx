import { Link } from "react-router";

function Contact() {
  return (
    <section className="page">
      <h1>Contact</h1>
      <p>Link를 누르면 새로고침 없이 다른 주소로 이동합니다.</p>
      <Link className="text-link" to="/">
        Home으로 이동
      </Link>
    </section>
  );
}

export default Contact;
