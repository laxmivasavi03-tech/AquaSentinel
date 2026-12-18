
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  useMap,
  useMapEvents,
  CircleMarker
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import "./SubmitIssue.css";

// Detects clicks on the map
function MapClickHandler({ onLocationSelect }) {
  useMapEvents({
    click(e) {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    }
  });

  return null;
}

// Automatically moves the map when a location is found
function MapUpdater({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 16);
    }
  }, [position, map]);

  return null;
}

function SubmitIssue() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    category: "",
    description: "",
    address: "",
    latitude: "",
    longitude: "",
    observedAt: "",
    severity: ""
  });

  const [photo, setPhoto] = useState(null);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [searching, setSearching] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
      ...(name === "address"
        ? { latitude: "", longitude: "" }
        : {})
    }));

    if (name === "address") {
      setSelectedPosition(null);
      setLocationMessage("");
    }
  };

  // Search address and move map automatically
  const handleAddressSearch = async () => {
    const address = formData.address.trim();

    if (!address) {
      setLocationMessage("Please enter an address.");
      return;
    }

    setSearching(true);
    setLocationMessage("Searching for location...");

    try {
      const searchAddress = async (query) => {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
            query
          )}&countrycodes=in&limit=1`
        );

        if (!response.ok) {
          throw new Error("Location search failed.");
        }

        return await response.json();
      };

      // First search the complete address entered by the user
      let results = await searchAddress(address);

      // If not found, try searching the general area
      if (!results.length) {
        results = await searchAddress(
          `${address}, Krishna Lanka, Vijayawada, Andhra Pradesh, India`
        );
      }

      // If still not found, try the known area as a final fallback
      if (!results.length) {
        results = await searchAddress(
          "Krishna Lanka, Vijayawada, Andhra Pradesh, India"
        );
      }

      if (results.length > 0) {
        const latitude = parseFloat(results[0].lat);
        const longitude = parseFloat(results[0].lon);

        setSelectedPosition([latitude, longitude]);

        setFormData((previousData) => ({
          ...previousData,
          latitude: latitude.toFixed(6),
          longitude: longitude.toFixed(6)
        }));

        setLocationMessage(
          "Location found! Check the marker on the map."
        );
      } else {
        setLocationMessage(
          "Address not found. Please select the location manually on the map."
        );
      }
    } catch (error) {
      console.error("Location search error:", error);

      setLocationMessage(
        "Unable to search location. Check your internet connection and try again."
      );
    } finally {
      setSearching(false);
    }
  };

  // Automatically fills latitude and longitude when map is clicked
  const handleLocationSelect = (latitude, longitude) => {
    setSelectedPosition([latitude, longitude]);

    setFormData((previousData) => ({
      ...previousData,
      latitude: latitude.toFixed(6),
      longitude: longitude.toFixed(6)
    }));

    setLocationMessage("Location selected successfully!");
  };

 
const handleSubmit = async (e) => {
  e.preventDefault();

  const token = localStorage.getItem("token");

  if (!token) {
    alert("Please login again. Authentication token not found.");
    navigate("/");
    return;
  }

  try {
    // Step 1: Send report details to Spring Boot
    const response = await fetch(
      "http://10.1.50.140:8080/api/reports",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({
          category: formData.category,
          description: formData.description,
          address: formData.address,
          latitude: Number(formData.latitude),
          longitude: Number(formData.longitude),
          severity: formData.severity || "MEDIUM",
          observedAt: formData.observedAt
        })
      }
    );

    const responseText = await response.text();

    let result;

    try {
      result = responseText ? JSON.parse(responseText) : {};
    } catch {
      result = { message: responseText };
    }

    if (!response.ok) {
      throw new Error(
        result.message || responseText || "Report submission failed"
      );
    }

    // Step 2: Get the newly created report ID
    const reportId = result.reportId;

    // Step 3: Upload photo separately, if selected
    if (photo) {
      if (!reportId) {
        alert(
          "Report saved, but its ID was not returned. Photo could not be uploaded."
        );
        return;
      }

      const photoData = new FormData();
      photoData.append("photo", photo);

      const photoResponse = await fetch(
        `http://10.1.50.140:8080/api/reports/${reportId}/photo`,
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${token}`
          },
          body: photoData
        }
      );

      if (!photoResponse.ok) {
        const photoError = await photoResponse.text();

        alert(
          "Report saved, but photo upload failed: " + photoError
        );
        return;
      }
    }

    alert("Water issue report submitted successfully!");

    navigate("/reporter-dashboard");

  } catch (error) {
    console.error("Report submission error:", error);

    alert("Failed to submit report: " + error.message);
  }
};

  return (
    <div className="submit-page">

      <header className="submit-header">
        <div className="submit-brand">
          <div className="submit-brand-icon">💧</div>
          <div>
            <h2>AquaSentinel</h2>
            <p>Water Intelligence</p>
          </div>
        </div>

        <button
          className="back-dashboard"
          onClick={() => navigate("/reporter-dashboard")}
        >
          ← Back to Dashboard
        </button>
      </header>

      <section className="submit-banner">
        <span>AQUASENTINEL • REPORTER PORTAL</span>
        <h1>Report a Water Issue</h1>
        <p>
          Help your community by reporting water leakage,
          overflowing tanks and water wastage.
        </p>
      </section>

      <div className="submit-form-card">

        <div className="form-heading">
          <h2>Issue Information</h2>
          <p>Fill in the details below to report a water-related issue.</p>
        </div>

        <form className="submit-form" onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Issue Category *</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="PIPE_LEAKAGE">Pipe Leakage</option>
              <option value="PUBLIC_TAP_LEAKAGE">Public Tap Leakage</option>
              <option value="OVERFLOWING_TANK">Overflowing Tank</option>
              <option value="WATER_WASTAGE">Water Wastage</option>
            </select>
          </div>

          <div className="form-group">
            <label>Estimated Severity</label>
            <select
              name="severity"
              value={formData.severity}
              onChange={handleChange}
            >
              <option value="">Select Severity</option>
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
            </select>
          </div>

          <div className="form-group full-width">
            <label>Description *</label>
            <textarea
              name="description"
              placeholder="Describe the water issue in detail..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Address input and search */}
          <div className="form-group full-width">
            <label>Location / Address *</label>

            <input
              type="text"
              name="address"
              placeholder="Enter the complete location"
              value={formData.address}
              onChange={handleChange}
              required
            />

            <button
              type="button"
              onClick={handleAddressSearch}
              disabled={searching}
              style={{
                marginTop: "10px",
                padding: "10px 18px",
                border: "none",
                borderRadius: "8px",
                backgroundColor: "#087e9b",
                color: "white",
                cursor: searching ? "not-allowed" : "pointer"
              }}
            >
              {searching ? "Searching..." : "Find Location on Map"}
            </button>

            {locationMessage && (
              <p className="map-status">
                {locationMessage}
              </p>
            )}
          </div>

          {/* Interactive Map */}
          <div className="form-group full-width">
            <label>Select Issue Location on Map *</label>

            <p className="map-instruction">
              Search your address to move the map automatically.
              You can also click on the map to select the exact location.
            </p>

            <div className="issue-map">
              <MapContainer
                center={[20.5937, 78.9629]}
                zoom={5}
                scrollWheelZoom={true}
                style={{ height: "350px", width: "100%" }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapUpdater position={selectedPosition} />

                <MapClickHandler
                  onLocationSelect={handleLocationSelect}
                />

                {selectedPosition && (
                  <CircleMarker
                    center={selectedPosition}
                    radius={9}
                    pathOptions={{
                      color: "#075985",
                      fillColor: "#06b6d4",
                      fillOpacity: 1
                    }}
                  />
                )}
              </MapContainer>
            </div>

            <p className="map-status">
              {selectedPosition
                ? "✓ Location selected successfully"
                : "No location selected. Search your address or click on the map."}
            </p>
          </div>

          <div className="form-group">
            <label>Latitude *</label>
            <input
              type="number"
              step="any"
              name="latitude"
              placeholder="Select from map"
              value={formData.latitude}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Longitude *</label>
            <input
              type="number"
              step="any"
              name="longitude"
              placeholder="Select from map"
              value={formData.longitude}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Observed Date and Time *</label>
            <input
              type="datetime-local"
              name="observedAt"
              value={formData.observedAt}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Upload Photo (Optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPhoto(e.target.files[0])}
            />
          </div>

          <div className="submit-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => navigate("/reporter-dashboard")}
            >
              Cancel
            </button>

            <button type="submit" className="submit-btn">
              Submit Water Issue →
            </button>
          </div>

        </form>
      </div>

      <footer className="submit-footer">
        © 2026 AquaSentinel | Water Intelligence & Monitoring
      </footer>

    </div>
  );
}

export default SubmitIssue;
