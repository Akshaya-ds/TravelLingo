function Country({ setStep, setCountry }) {
  const countries = [
    "japan",
    "france",
    "usa",
    "italy",
    "spain",
    "germany",
    "uae",
    "china",
    "south_korea"
  ];

  return (
    <div className="container">
      <h2>🌍 WHERE ARE YOU TRAVELING?</h2>

      <div className="grid">
        {countries.map((c) => (
          <button
            key={c}
            className="card"
            onClick={() => {
              setCountry(c);
              setStep("phrases");
            }}
          >
            {c.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Country;