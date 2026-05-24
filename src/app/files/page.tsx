"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";

import { devices } from "@/data/devices";

export default function FilesPage() {

  const [deviceCode, setDeviceCode] =
    useState("");

  const [deviceName, setDeviceName] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [fileType, setFileType] =
    useState("");

  const [selectedFile, setSelectedFile] =
    useState<File | null>(null);

  const [files, setFiles] =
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

  function handleSaveFile() {

    if (
      !deviceCode ||
      !deviceName ||
      !fileType ||
      !selectedFile
    ) {

      alert("يرجى إدخال جميع البيانات");

      return;
    }

    const newFile = {

      id: Date.now(),

      deviceCode,

      deviceName,

      department,

      fileType,

      fileName: selectedFile.name,

      uploadDate:
        new Date().toLocaleDateString(),

    };

    setFiles((prev) => [
      ...prev,
      newFile,
    ]);

    setDeviceCode("");

    setDeviceName("");

    setDepartment("");

    setFileType("");

    setSelectedFile(null);

    alert("تم رفع الملف");

  }

  function getFileIcon(type: string) {

    switch (type) {

      case "PDF":
        return "📄";

      case "Image":
        return "🖼️";

      case "Contract":
        return "📁";

      case "Insurance":
        return "🛡️";

      case "Manual":
        return "📘";

      case "Certificate":
        return "🏆";

      default:
        return "📄";
    }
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

          ملفات الأجهزة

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

            <select
              value={fileType}
              onChange={(e) =>
                setFileType(
                  e.target.value
                )
              }
              className="
                border
                p-3
                rounded-lg
              "
            >

              <option value="">
                اختر نوع الملف
              </option>

              <option value="PDF">
                PDF
              </option>

              <option value="Image">
                صورة
              </option>

              <option value="Contract">
                عقد
              </option>

              <option value="Insurance">
                تأمين
              </option>

              <option value="Manual">
                Manual
              </option>

              <option value="Certificate">
                Certificate
              </option>

            </select>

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

          <div className="mt-6">

            <button
              onClick={handleSaveFile}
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

              رفع الملف

            </button>

          </div>

        </div>

        <div className="space-y-4">

          {files.map((file) => (

            <div
              key={file.id}
              className="
                bg-white
                rounded-2xl
                shadow
                p-6
                flex
                justify-between
                items-center
              "
            >

              <div>

                <div
                  className="
                    flex
                    items-center
                    gap-3
                    mb-2
                  "
                >

                  <span className="text-3xl">

                    {getFileIcon(
                      file.fileType
                    )}

                  </span>

                  <h2
                    className="
                      text-2xl
                      font-bold
                      text-blue-700
                    "
                  >

                    {file.fileName}

                  </h2>

                </div>

                <div className="space-y-1">

                  <p>

                    <span className="font-bold">
                      الجهاز:
                    </span>

                    {" "}

                    {file.deviceName}

                  </p>

                  <p>

                    <span className="font-bold">
                      الكود:
                    </span>

                    {" "}

                    {file.deviceCode}

                  </p>

                  <p>

                    <span className="font-bold">
                      النوع:
                    </span>

                    {" "}

                    {file.fileType}

                  </p>

                  <p>

                    <span className="font-bold">
                      تاريخ الرفع:
                    </span>

                    {" "}

                    {file.uploadDate}

                  </p>

                </div>

              </div>

              <button
                className="
                  bg-blue-600
                  text-white
                  px-5
                  py-2
                  rounded-xl
                  hover:bg-blue-700
                  transition
                "
              >

                عرض

              </button>

            </div>

          ))}

        </div>

      </main>

    </div>

  );
}