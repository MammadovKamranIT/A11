
import React, { useState } from "react";
import "../Design.css";


export default function AddData() {
    const [form, setForm] = useState({
        city: "",
        sqm: "",
        bedrooms: "",
        bathrooms: "",
        price: "",

    });

    const [price, setPrice] = useState(null);

    const [message, setMessage] = useState("");


    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
        setPrice(null);
    };

    const handlePredict = async (e) => {
        e.preventDefault();


        // Replace with your ML backend API
        const response = await fetch("http://localhost:5157/api/values", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(form),
        });

        if (form.price == null) {

        const data = await response.json();
        setPrice(data.priceAZN); }

        else {
            setMessage("✨ Data was added successfully!");

        }
    };

    return (
        <div className="predictor-page">
            <div className="predictor-card">
                <div className="logo">⌂ EstatePredict</div>

                <h1>Add new data</h1>


                <form onSubmit={handlePredict}>
                    <label>City</label>
                    <input
                        name="city"
                        placeholder="Enter city"
                        value={form.city}
                        onChange={handleChange}
                        required
                    />

                    <label>Square meters (m²)</label>
                    <input
                        type="number"
                        name="sqm"
                        placeholder="e.g. 120"
                        value={form.sqm}
                        onChange={handleChange}
                        min="1"
                        required
                    />

                    <div className="input-row">
                        <div>
                            <label>Bedrooms</label>
                            <input
                                type="number"
                                name="bedrooms"
                                placeholder="3"
                                value={form.bedrooms}
                                onChange={handleChange}
                                min="0"
                                required
                            />
                        </div>

                        <div>
                            <label>Bathrooms</label>
                            <input
                                type="number"
                                name="bathrooms"
                                placeholder="2"
                                value={form.bathrooms}
                                onChange={handleChange}
                                min="0"
                                required
                            />
                        </div>

                        <div>
                            <label>Price</label>
                            <input
                                type="number"
                                name="price"
                                placeholder="0"
                                value={form.price}
                                onChange={handleChange}
                                min="0"
                                required
                            />
                        </div>

                    </div>

                    <button type="submit">
                        ✨ Add data
                    </button>
                    <div>
                        <input
                            type="file"
                            accept=".csv"
                            ref={fileInputRef}
                            onChange={handleFileChange}
                            style={{ display: "none" }}
                        />
                        <button type="button" onClick={handleButtonClick}>
                            Import & Append CSV
                        </button>

                    </div>


                </form>

                {message && (
                    <p style={{ color: "green" }}>
                        {message}
                    </p>
                )}

                {/*{price !== null && (*/}
                {/*    <div className="result">*/}
                {/*        <p>Estimated Property Value</p>*/}
                {/*        <h2>{Number(price).toLocaleString()} AZN</h2>*/}
                {/*    </div>*/}
                {/*)}*/}
            </div>
        </div>
    );
}
