import "./Contact.css";
export default function Contact() {
  return (
    <div className="contact">
      <form action="https://formspree.io/f/mrewgbea" method="POST">
        <h2>Contact Me</h2>
        <input type="text" name="name" placeholder="Enter Name" />
        <input type="email" name="email" placeholder="Enter Email" />
        <textarea name="message" placeholder="Message.."></textarea>
        <button>Submit</button>
      </form>
    </div>
  );
}
