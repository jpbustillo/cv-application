import FormField from "./FormField";
import "../styles/card.css";

function GeneralInfo({ info, onChange }) {
  function handleChange(e) {
    const { name, value } = e.target;
    onChange(name, value);
  }

  return (
    <section className="card general-info">
      <h2 className="card-title">Personal Details</h2>
      <div className="form-stack">
        <FormField
          label="Full name"
          name="name"
          value={info.name}
          onChange={handleChange}
        />
        <FormField
          label="Email"
          tag="recommended"
          name="email"
          type="email"
          value={info.email}
          onChange={handleChange}
        />
        <FormField
          label="Phone number"
          tag="recommended"
          name="phone"
          type="tel"
          value={info.phone}
          onChange={handleChange}
        />
        <FormField
          label="Address"
          tag="optional"
          name="address"
          value={info.address}
          onChange={handleChange}
        />
        <FormField 
          label="GitHub / Portfolio"
          tag="optional"
          name="link"
          type="url"
          placeholder="github.com/your-username"
          value={info.link}
          onChange={handleChange}
        />
      </div>
    </section>
  );
}

export default GeneralInfo;
