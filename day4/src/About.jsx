import { Link } from "react-router";

function About() {
  return (
    <section className="page">
      <h1>About</h1>
      <p>React Router에서 Route로 연결된 About 페이지입니다.</p>
      <Link className="text-link" to="/contact">
        Contact로 이동
      </Link>
    </section>
  );
}

export default About;
