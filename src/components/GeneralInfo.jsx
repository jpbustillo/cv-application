import "../styles/GeneralInfo.css";

function GeneralInfo({ info, onChange }) {
  function handleChange(e) {
    const { name, value } = e.target;
    onChange(name, value);
  }

  return (
    <section className="general-info">
      <h2>Personal Details</h2>

      <label htmlFor="personal-name">Full name</label>
      <input
        id="personal-name"
        name="name"
        type="text"
        value={info.name}
        onChange={handleChange}
      />

      <label htmlFor="personal-email">Email</label>
      <input
        id="personal-email"
        name="email"
        type="email"
        value={info.email}
        onChange={handleChange}
      />

      <label htmlFor="personal-phone">Phone number</label>
      <input
        id="personal-phone"
        name="phone"
        type="tel"
        value={info.phone}
        onChange={handleChange}
      />

      <label htmlFor="personal-address">Address</label>
      <input
        id="personal-address"
        name="address"
        type="text"
        value={info.address}
        onChange={handleChange}
      />
    </section>
  );
}

export default GeneralInfo;
