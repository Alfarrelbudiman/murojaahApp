import React, { useState, useEffect } from "react";
import "./Murojaah.css"

function MurojaahTracker() {
    const [surah, setSurah] = useState("");
    const [ayat, setAyat] = useState("")
    const [targets, setTargets] = useState(() => {
        const saved = localStorage.getItem("targets");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("targets", JSON.stringify(targets));
    }, [targets]);

    const handleAddtarget = () => {
        if (surah.trim() === "" || ayat.trim() === "") return;

        const newTarget = {
            id: Date.now(),
            surah,
            ayat,
            completed: false,
        };

        setTargets([...targets, newTarget]);
        setSurah("");
        setAyat("");
    }

    const handleDeleteTarget = (id) => {
        const updated = targets.filter((t) => t.id !== id);
        setTargets(updated);
    };

    const handleToggle = (id) => {
        const updated = targets.map((t) => t.id === id ? { ...t, completed: !t.completed } : t
        )
        setTargets(updated);
    };

    return (
        <div className="tracker-container">
            <div className="tracker-card">
                <h1 className="title">
                    Muroja'ah Tracker
                </h1>

                <div className="input-group">
                    <input type="text"
                        placeholder="nama surat"
                        value={surah}
                        onChange={(e) => setSurah(e.target.value)} />

                    <input type="text"
                        placeholder="ayat"
                        value={ayat}
                        onChange={(e) => setAyat(e.target.value)}
                    />
                </div>

                <button className="add-btn" onClick={handleAddtarget}>
                    tambah target
                </button>
                <ul className="target-list">
                    {targets.map((t) => (
                         <li
                            key={t.id}
                            className={t.completed ? "completed" : ""}
                            onClick={() =>
                                handleToggle(t.id)}>
                            {t.surah} - {t.ayat}
                            <button
                                className="delete-btn"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteTarget(t.id);
                                }}
                            > hapus </button>
                        </li>
                    ))}
                </ul>

            </div>

        </div>
    )
}

export default MurojaahTracker
