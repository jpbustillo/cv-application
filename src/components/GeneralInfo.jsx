import FormField from "./FormField";
import "../styles/card.css";

function GeneralInfo({ info, onChange }) {
  function handleChange(e) {
    const { name, value } = e.target;
    onChange(name, value);
  }

  return (
    <section className="card general-info">
      <h2>Personal Details</h2>
      <FormField
        label="Full name"
        name="name"
        value={info.name}
        onChange={handleChange}
      />
      <FormField
        label="Email"
        name="email"
        type="email"
        value={info.email}
        onChange={handleChange}
      />
      <FormField
        label="Phone number"
        name="phone"
        type="tel"
        value={info.phone}
        onChange={handleChange}
      />
      <FormField
        label="Address"
        name="address"
        value={info.address}
        onChange={handleChange}
      />
    </section>
  );
}

export default GeneralInfo;
