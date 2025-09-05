import { useEffect, useState } from "react";

export default function ShowSchools() {
  const [schools, setSchools] = useState([]);

  useEffect(() => {
    const fetchSchools = async () => {
      try {
        const res = await fetch("/api/getSchools");
        const data = await res.json();

        // ✅ Ensure data is always an array
        if (Array.isArray(data)) {
          setSchools(data);
        } else if (Array.isArray(data.schools)) {
          setSchools(data.schools);
        } else {
          setSchools([]); // fallback
        }
      } catch (err) {
        console.error("Error fetching schools:", err);
        setSchools([]);
      }
    };

    fetchSchools();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2 className="text-2xl font-bold mb-4">Schools</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: 20,
        }}
      >
        {schools.length > 0 ? (
          schools.map((school) => (
            <div
              key={school.id}
              style={{
                border: "1px solid #ccc",
                padding: 10,
                borderRadius: 10,
                background: "#fff",
              }}
            >
              <img
                src={school.image}
                alt={school.name}
                style={{
                  width: "100%",
                  height: 150,
                  objectFit: "cover",
                  borderRadius: 8,
                }}
              />
              <h3 className="font-semibold text-lg mt-2">{school.name}</h3>
              <p>{school.address}</p>
              <p>
                {school.city}, {school.state}
              </p>
              <p>📞 {school.contact}</p>
              <p>✉️ {school.email_id}</p>
            </div>
          ))
        ) : (
          <p>No schools found</p>
        )}
      </div>
    </div>
  );
}
