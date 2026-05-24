"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/Sidebar";

export default function DevicesPage() {

  const [showForm, setShowForm] = useState(false);

  const [devices, setDevices] = useState<any[]>([]);

  const [deviceName, setDeviceName] = useState("");

  const [department, setDepartment] = useState("");

  const [manufacturer, setManufacturer] = useState("");

  const [building, setBuilding] = useState("");

  const [floor, setFloor] = useState("");

  const [departmentNumber, setDepartmentNumber] =
    useState("");

  const [serialNumber, setSerialNumber] =
    useState("");

  const [searchTerm, setSearchTerm] =
    useState("");

  useEffect(() => {

    fetchDevices();

  }, []);

  async function fetchDevices() {

    const { data, error } =
      await supabase
        .from("devices")
        .select("*")
        .order("id", { ascending: false });

    if (error) {

      console.log(error);

      return;
    }

    setDevices(data || []);
  }

  const generatedCode =
    `${building}${floor}${departmentNumber}${serialNumber.slice(-4)}`;

  const filteredDevices = searchTerm

    ? devices.filter((device) =>
        device.code?.includes(searchTerm)
      )

    : devices;

  async function handleAddDevice() {

    if (
      !deviceName ||
      !department ||
      !manufacturer ||
      !serialNumber
    ) {

      alert("أدخل جميع البيانات");

      return;
    }

    // تنظيف وتوحيد اسم القسم

    const dep =
      department.trim().toLowerCase();

    let normalizedDepartment = "";

    if (dep === "er") {

      normalizedDepartment = "ER";

    } else if (dep === "icu") {

      normalizedDepartment = "ICU";

    } else if (dep === "lab") {

      normalizedDepartment = "LAB";

    } else if (dep === "ot") {

      normalizedDepartment = "OT";

    } else if (dep === "radiology") {

      normalizedDepartment = "RADIOLOGY";

    } else if (dep === "nicu") {

      normalizedDepartment = "NICU";

    } else if (dep === "ward") {

      normalizedDepartment = "WARD";

    } else if (dep === "dental") {

      normalizedDepartment = "DENTAL";

    } else if (dep === "pharmacy") {

      normalizedDepartment = "PHARMACY";

    } else if (dep === "endoscopy") {

      normalizedDepartment = "ENDOSCOPY";

    } else if (dep === "cssd") {

      normalizedDepartment = "CSSD";

    } else if (dep === "dialysis") {

      normalizedDepartment = "DIALYSIS";

    } else {

      normalizedDepartment =
        department.trim().toUpperCase();
    }

    // تحديد شهر PPM تلقائيًا

    let ppmMonth = "";

    if (
      [
        "ER",
        "ICU",
        "LAB",
        "OT",
      ].includes(normalizedDepartment)
    ) {

      ppmMonth = "January";

    } else if (
      [
        "RADIOLOGY",
        "NICU",
        "WARD",
        "DENTAL",
      ].includes(normalizedDepartment)
    ) {

      ppmMonth = "April";

    } else if (
      [
        "PHARMACY",
        "ENDOSCOPY",
        "CSSD",
        "DIALYSIS",
      ].includes(normalizedDepartment)
    ) {

      ppmMonth = "July";

    } else {

      ppmMonth = "November";
    }

    // حفظ الجهاز

    const { error } = await supabase
      .from("devices")
      .insert([
        {
          code: generatedCode,
          name: deviceName,
          manufacturer: manufacturer,
          serial_number: serialNumber,
          department: normalizedDepartment,
          ppm_month: ppmMonth,
          status: "يعمل",
        },
      ]);

    if (error) {

      console.log(error);

      alert("حدث خطأ أثناء حفظ الجهاز");

      return;
    }

    // إنشاء النشاط

    await supabase
      .from("device_activity")
      .insert([
        {
          device_code: generatedCode,
          activity_type: "Device Created",
          description: "تم إنشاء الجهاز",
        },
      ]);

    // إضافة الجهاز إلى PPM

    const { error: ppmError } =
      await supabase
        .from("ppm_schedule")
        .insert([
          {
            device_code: generatedCode,
            device_name: deviceName,
            department: normalizedDepartment,
            ppm_month: ppmMonth,
            next_ppm_date: "2026-06-01",
            status: "Pending",
          },
        ]);

    if (ppmError) {

      console.log(ppmError);

      alert("تم حفظ الجهاز لكن حدث خطأ في PPM");

      return;
    }

    alert("تم حفظ الجهاز وإضافته إلى PPM");

    // تنظيف الفورم

    setDeviceName("");
    setDepartment("");
    setManufacturer("");
    setBuilding("");
    setFloor("");
    setDepartmentNumber("");
    setSerialNumber("");

    fetchDevices();

    setShowForm(false);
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

        <div className="flex justify-between items-center mb-10">

          <h1
            className="
              text-4xl
              font-bold
              text-blue-700
            "
          >

            الأجهزة الطبية

          </h1>

          <button
            onClick={() => setShowForm(true)}
            className="
              bg-blue-700
              text-white
              px-6
              py-3
              rounded-xl
              hover:bg-blue-800
              transition
            "
          >

            إضافة جهاز

          </button>

        </div>

        {showForm && (

          <div
            className="
              bg-white
              p-6
              rounded-2xl
              shadow
              mb-8
            "
          >

            <div className="grid grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="رقم المبنى"
                value={building}
                onChange={(e) =>
                  setBuilding(e.target.value)
                }
                className="
                  border
                  p-3
                  rounded-lg
                "
              />

              <input
                type="text"
                placeholder="رقم الطابق"
                value={floor}
                onChange={(e) =>
                  setFloor(e.target.value)
                }
                className="
                  border
                  p-3
                  rounded-lg
                "
              />

              <input
                type="text"
                placeholder="رقم القسم"
                value={departmentNumber}
                onChange={(e) =>
                  setDepartmentNumber(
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
                placeholder="الرقم التسلسلي"
                value={serialNumber}
                onChange={(e) =>
                  setSerialNumber(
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
                onChange={(e) =>
                  setDeviceName(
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
                placeholder="القسم"
                value={department}
                onChange={(e) =>
                  setDepartment(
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
                placeholder="الشركة المصنعة"
                value={manufacturer}
                onChange={(e) =>
                  setManufacturer(
                    e.target.value
                  )
                }
                className="
                  border
                  p-3
                  rounded-lg
                "
              />

            </div>

            <div
              className="
                mt-6
                flex
                justify-between
                items-center
              "
            >

              <p
                className="
                  text-blue-700
                  font-bold
                  text-lg
                "
              >

                Device Code:
                {" "}
                {generatedCode}

              </p>

              <button
                onClick={handleAddDevice}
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

                حفظ الجهاز

              </button>

            </div>

          </div>

        )}

        <input
          type="text"
          placeholder="ابحث بالكود"
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(
              e.target.value
            )
          }
          className="
            border
            p-4
            rounded-xl
            w-full
            mb-8
            bg-white
          "
        />

        <table
          className="
            w-full
            bg-white
            rounded-2xl
            overflow-hidden
            shadow
          "
        >

          <thead
            className="
              bg-blue-900
              text-white
            "
          >

            <tr>

              <th className="p-5">
                الكود
              </th>

              <th className="p-5">
                اسم الجهاز
              </th>

              <th className="p-5">
                الشركة
              </th>

              <th className="p-5">
                القسم
              </th>

              <th className="p-5">
                الحالة
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredDevices.map((device) => (

              <tr
                key={device.id}
                className="
                  border-b
                  hover:bg-gray-50
                  transition
                "
              >

                <td className="p-5">

                  <a
                    href={`/devices/${device.code}`}
                    className="
                      text-blue-700
                      font-bold
                      hover:underline
                    "
                  >

                    {device.code}

                  </a>

                </td>

                <td className="p-5">

                  {device.name}

                </td>

                <td className="p-5">

                  {device.manufacturer}

                </td>

                <td className="p-5">

                  {device.department}

                </td>

                <td className="p-5">

                  <span
                    className={
                      device.status === "يعمل"
                        ? "text-green-600 font-bold"
                        : device.status === "معطل"
                        ? "text-red-600 font-bold"
                        : "text-yellow-600 font-bold"
                    }
                  >

                    {device.status}

                  </span>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </main>

    </div>

  );
}