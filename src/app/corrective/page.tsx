"use client";

import { useState } from "react";

import Sidebar from "@/components/Sidebar";

import { supabase } from "@/lib/supabase";

export default function CorrectivePage() {

  const [deviceCode, setDeviceCode] =
    useState("");

  const [deviceName, setDeviceName] =
    useState("");

  const [engineer, setEngineer] =
    useState("");

  const [problem, setProblem] =
    useState("");

  const [action, setAction] =
    useState("");

  const [spareParts, setSpareParts] =
    useState("");

  const [date, setDate] =
    useState("");

  const [selectedFile, setSelectedFile] =
    useState<any>(null);

  const [reports, setReports] =
    useState<any[]>([]);

  async function handleDeviceCode(
    code: string
  ) {

    setDeviceCode(code);

    const { data } =
      await supabase
        .from("devices")
        .select("*")
        .eq("code", code)
        .single();

    if (data) {

      setDeviceName(data.name);

    } else {

      setDeviceName("");
    }
  }

  async function handleSaveReport() {

    if (
      !deviceCode ||
      !deviceName ||
      !engineer ||
      !problem ||
      !action ||
      !date
    ) {

      alert(
        "يرجى إدخال جميع البيانات"
      );

      return;
    }

    let fileUrl = "";

    let fileName = "";

    // Upload File

    if (selectedFile) {

      const filePath =
        `${Date.now()}-${selectedFile.name}`;

      const {
        error: uploadError,
      } = await supabase.storage
        .from("corrective-files")
        .upload(
          filePath,
          selectedFile
        );

      if (uploadError) {

        console.log(uploadError);

        alert("فشل رفع الملف");

        return;
      }

      const {
        data: publicUrlData,
      } = supabase.storage
        .from("corrective-files")
        .getPublicUrl(filePath);

      fileUrl =
        publicUrlData.publicUrl;

      fileName =
        selectedFile.name;
    }

    // Save Corrective

    const { error } =
      await supabase
        .from(
          "corrective_maintenance"
        )
        .insert([
          {
            device_code:
              deviceCode,

            issue: problem,

            action_taken:
              action,

            engineer:
              engineer,

            spare_parts:
              spareParts,

            maintenance_date:
              date,

            file_url:
              fileUrl,

            file_name:
              fileName,
          },
        ]);

    if (error) {

      console.log(error);

      alert("حدث خطأ");

      return;
    }

    // Save Activity

    await supabase
      .from("device_activity")
      .insert([
        {
          device_code:
            deviceCode,

          activity_type:
            "Corrective Maintenance",

          description:
            `تمت صيانة corrective بواسطة ${engineer}`,
        },
      ]);

    alert(
      "تم حفظ تقرير الصيانة"
    );

    setDeviceCode("");

    setDeviceName("");

    setEngineer("");

    setProblem("");

    setAction("");

    setSpareParts("");

    setDate("");

    setSelectedFile(null);

    fetchReports();
  }

  async function fetchReports() {

    const { data } =
      await supabase
        .from(
          "corrective_maintenance"
        )
        .select("*")
        .order(
          "maintenance_date",
          {
            ascending: false,
          }
        );

    setReports(data || []);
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

          الصيانة التصحيحية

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

          <div
            className="
              grid
              grid-cols-2
              gap-4
            "
          >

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
              placeholder="اسم المهندس"
              value={engineer}
              onChange={(e) =>
                setEngineer(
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
              placeholder="قطع الغيار"
              value={spareParts}
              onChange={(e) =>
                setSpareParts(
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
              type="date"
              value={date}
              onChange={(e) =>
                setDate(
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
              type="file"
              onChange={(e) => {

                if (
                  e.target.files
                ) {

                  setSelectedFile(
                    e.target.files[0]
                  );
                }
              }}
              className="
                border
                p-3
                rounded-lg
              "
            />

          </div>

          <textarea
            placeholder="وصف المشكلة"
            value={problem}
            onChange={(e) =>
              setProblem(
                e.target.value
              )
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
            placeholder="الإجراء التصحيحي"
            value={action}
            onChange={(e) =>
              setAction(
                e.target.value
              )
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
              onClick={
                handleSaveReport
              }
              className="
                bg-green-600
                text-white
                px-6
                py-3
                rounded-xl
              "
            >

              حفظ التقرير

            </button>

          </div>

        </div>

      </main>

    </div>
  );
}