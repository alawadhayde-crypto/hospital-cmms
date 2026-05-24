"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import { devices } from "@/data/devices";

export default function TrainingPage() {

  const [deviceCode, setDeviceCode] =
    useState("");

  const [deviceName, setDeviceName] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [trainers, setTrainers] =
    useState("");

  const [trainees, setTrainees] =
    useState("");

  const [date, setDate] =
    useState("");

  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const [trainingReports, setTrainingReports] =
    useState<any[]>([]);

  function handleDeviceCode(code: string) {

    setDeviceCode(code);

    const foundDevice = devices.find(
      (device) => device.code === code
    );

    if (foundDevice) {

      setDeviceName(foundDevice.name);

      setDepartment(foundDevice.department);

    } else {

      setDeviceName("");

      setDepartment("");

    }
  }

  function handleSaveTraining() {

    if (
      !deviceCode ||
      !deviceName ||
      !trainers ||
      !trainees ||
      !date
    ) {

      alert("يرجى إدخال جميع البيانات");

      return;
    }

    const newTraining = {

      id: Date.now(),

      deviceCode,

      deviceName,

      department,

      trainers,

      trainees,

      date,

      fileName:
        selectedFile
          ? selectedFile.name
          : "",

    };

    setTrainingReports((prev) => [
      ...prev,
      newTraining,
    ]);

    setDeviceCode("");

    setDeviceName("");

    setDepartment("");

    setTrainers("");

    setTrainees("");

    setDate("");

    setSelectedFile(null);

    alert("تم حفظ التدريب");

  }

  return (

    <div className="flex">

      <Sidebar />

      <main
        className="
          flex-1
          p-10
          bg-gray-100
          min-h-screen
        "
        dir="rtl"
      >

        <h1
          className="
            text-4xl
            font-bold
            text-blue-700
            mb-10
          "
        >

          التدريب

        </h1>

        <div
          className="
            bg-white
            rounded-2xl
            shadow
            p-8
            mb-10
          "
        >

          <div className="grid grid-cols-2 gap-4">

            <input
              type="text"
              placeholder="كود الجهاز"
              value={deviceCode}
              onChange={(e) =>
                handleDeviceCode(
                  e.target.value
                )
              }
              className="
                border
                p-3
                rounded-lg
              "
            />

            <input
              type="text"
              placeholder="اسم الجهاز"
              value={deviceName}
              readOnly
              className="
                border
                p-3
                rounded-lg
                bg-gray-100
              "
            />

            <input
              type="text"
              placeholder="القسم"
              value={department}
              readOnly
              className="
                border
                p-3
                rounded-lg
                bg-gray-100
              "
            />

            <input
              type="date"
              value={date}
              onChange={(e) =>
                setDate(e.target.value)
              }
              className="
                border
                p-3
                rounded-lg
              "
            />

            <input
              type="file"
              onChange={(e) => {

                if (e.target.files) {

                  setSelectedFile(
                    e.target.files[0]
                  );

                }

              }}
              className="
                border
                p-3
                rounded-lg
                col-span-2
              "
            />

          </div>

          <textarea
            placeholder="المدربين"
            value={trainers}
            onChange={(e) =>
              setTrainers(e.target.value)
            }
            className="
              border
              p-4
              rounded-lg
              w-full
              mt-4
              h-32
            "
          />

          <textarea
            placeholder="المتدربين"
            value={trainees}
            onChange={(e) =>
              setTrainees(e.target.value)
            }
            className="
              border
              p-4
              rounded-lg
              w-full
              mt-4
              h-32
            "
          />

          <div className="mt-6">

            <button
              onClick={handleSaveTraining}
              className="
                bg-green-600
                text-white
                px-6
                py-3
                rounded-xl
                hover:bg-green-700
                transition
              "
            >

              حفظ التدريب

            </button>

          </div>

        </div>

        <div className="space-y-4">

          {trainingReports.map((report) => (

            <div
              key={report.id}
              className="
                bg-white
                rounded-2xl
                shadow
                p-6
              "
            >

              <div
                className="
                  flex
                  justify-between
                  items-center
                  mb-4
                "
              >

                <h2
                  className="
                    text-2xl
                    font-bold
                    text-blue-700
                  "
                >

                  {report.deviceName}

                </h2>

                <span
                  className="
                    text-gray-500
                  "
                >

                  {report.date}

                </span>

              </div>

              <div className="space-y-3">

                <p>

                  <span className="font-bold">
                    كود الجهاز:
                  </span>

                  {" "}

                  {report.deviceCode}

                </p>

                <p>

                  <span className="font-bold">
                    القسم:
                  </span>

                  {" "}

                  {report.department}

                </p>

                <div>

                  <p className="font-bold mb-2">

                    المدربين:

                  </p>

                  <div
                    className="
                      bg-gray-100
                      rounded-xl
                      p-4
                      whitespace-pre-line
                    "
                  >

                    {report.trainers}

                  </div>

                </div>

                <div>

                  <p className="font-bold mb-2">

                    المتدربين:

                  </p>

                  <div
                    className="
                      bg-gray-100
                      rounded-xl
                      p-4
                      whitespace-pre-line
                    "
                  >

                    {report.trainees}

                  </div>

                </div>

                {
                  report.fileName && (

                    <p>

                      <span className="font-bold">
                        الملف:
                      </span>

                      {" "}

                      {report.fileName}

                    </p>

                  )
                }

              </div>

            </div>

          ))}

        </div>

      </main>

    </div>

  );
}