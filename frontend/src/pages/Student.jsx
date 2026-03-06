import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import axios from "axios";

const StudentPage = () => {
  const qrRegionId = "reader";

  const html5QrCodeRef = useRef(null);
  const scannedRef = useRef(false);

  const [message, setMessage] = useState("");
  const [scanning, setScanning] = useState(true);

  const token = localStorage.getItem("token");

  const startScanner = async () => {
    scannedRef.current = false;
    setMessage("");
    setScanning(true);

    html5QrCodeRef.current = new Html5Qrcode(qrRegionId);

    const config = {
      fps: 10,
      qrbox: { width: 250, height: 250 },
    };

    try {
      await html5QrCodeRef.current.start(
        { facingMode: "environment" },
        config,
        async (decodedText) => {
          if (scannedRef.current) return;
          scannedRef.current = true;

          try {
            await html5QrCodeRef.current.stop();
            setScanning(false);

            const res = await axios.post(
              "http://localhost:4000/api/attendance/mark",
              { qrToken: decodedText },
              {
                headers: {
                  Authorization: token,
                },
              }
            );

            setMessage(res.data.message);
          } catch (err) {
            console.error(err);
            setMessage(
              err.response?.data?.message || "Failed to mark attendance"
            );
          }
        },
        () => {}
      );
    } catch (err) {
      console.error("Scanner start error:", err);
      setMessage("Camera access failed");
    }
  };

  useEffect(() => {
    startScanner();

    return () => {
      if (html5QrCodeRef.current) {
        html5QrCodeRef.current
          .stop()
          .catch(() => {});
      }
    };
  }, []);

  return (
    <div className="p-10 flex flex-col items-center">
      <h1 className="text-2xl font-bold mb-4">Scan QR for Attendance</h1>

      <div id={qrRegionId} className="w-80 mb-4"></div>

      {message && (
        <p className="font-semibold text-lg mb-4 text-green-600">
          {message}
        </p>
      )}

      {!scanning && (
        <button
          onClick={startScanner}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Scan Again
        </button>
      )}
    </div>
  );
};

export default StudentPage;