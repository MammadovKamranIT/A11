
import React, {useRef, useState} from "react";
import "../Design.css";



export default function AddData() {


    const [form, setForm] = useState({
        city: "",
        sqm: "",
        bedrooms: "",
        bathrooms: "",
        price: "",

    });


    const [file, setFile] = useState(null);


    const [message, setMessage] = useState("");




    const handleChange = (e) => {


        setForm({
            ...form,
            [e.target.name]: e.target.value,
        })


        setMessage(null);



    };


    const handleAdd = async (e) => {
        e.preventDefault();



        // Replace with your ML backend API
        const response = await fetch("http://localhost:5157/api/addData/addrow", {

            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(form),



        });


        setMessage("✨ Data was added successfully!");


    };



    const handleUpload = async () => {



        const formData = new FormData();
        formData.append("file", file, file.name);

        const response = await fetch('http://localhost:5157/api/addData/addCsv', {

            method: "POST",
            body: formData,

        });

        setMessage("✨ Data was added successfully!");


    }



    const handleRetrain = async () => {


        const response = await fetch('http://localhost:5157/api/addData/retrain', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                // Include auth token if using JWT
                // 'Authorization': `Bearer ${localStorage.getItem('token')}`
            },
        });


        const text = await response.text();
        const data = text ? JSON.parse(text) : {};
        const cleanText = Array.isArray(data) ? data.join(', ') : data;



        setMessage(cleanText);


    }


    return (

        <div className="predictor-page">
            <div className="predictor-card">
                <div className="logo">⌂ EstatePredict</div>

                <h1>Add new data</h1>


                <form onSubmit={handleAdd}>
                    <label>City</label>
                    <input
                        name="city"
                        placeholder="Enter city"
                        value={form.city}
                        onChange={handleChange}

                    />

                    <label>Square meters (m²)</label>
                    <input
                        type="number"
                        name="sqm"
                        placeholder="e.g. 120"
                        value={form.sqm}
                        onChange={handleChange}
                        min="1"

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

                            />
                        </div>

                    </div>

                    <button type="submit">
                        ✨ Add data
                    </button>


                </form>

                <div>
                    <input className="textInput"
                        type="file"
                        accept=".csv"
                        onChange={(e) => {setFile(e.target.files[0]); setMessage(null)} }
                    />


                    <button onClick={handleUpload}>
                        Import & Append CSV
                    </button>

                </div>


                <div>
                    <button onClick={handleRetrain}>
                        Retrain
                    </button>
                </div>



                {message && (
                    <p style={{ color: "green", fontSize: "1.2rem" }}>
                        {message}
                    </p>
                )}

            </div>

        </div>

    );

}
