"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Sidebar from "@/components/Sidebar";

export default function DeviceDetailsPage() {

  const params = useParams();
  const code = params.code;

  const [device, setDevice] = useState<any>(null);

  const [activities, setActivities] =
    useState<any[]>([]);

  const [correctives, setCorrectives] =
    useState<any[]>([]);

  const [files, setFiles] =
    useState<any[]>([]);

  const [ppmData, setPpmData] =
    useState<any[]>([]);

  const [activeTab, setActiveTab] =
    useState("");

  useEffect(() => {

    fetchDevice();

  }, []);

  async function fetchDevice() {

    // DEVICE

    const { data: deviceData } =
      await supabase
        .from("devices")
        .select("*")
        .eq("code", code)
        .single();

    setDevice(deviceData);

    // ACTIVITY

    const { data: activityData } =
      await supabase
        .from("device_activity")
        .select("*")
        .eq("device_code", code)
        .order("created_at", {
          ascending: false,
        });

    setActivities(activityData || []);

    // CORRECTIVE

    const { data: correctiveData } =
      await supabase
        .from("corrective_maintenance")
        .select("*")
        .eq("device_code", code)
        .order("maintenance_date", {
          ascending: false,
        });

    setCorrectives(correctiveData || []);

    // FILES

    const { data: filesData } =
      await supabase
        .from("device_files")
        .select("*")
        .eq("device_code", code)
        .order("uploaded_at", {
          ascending: false,
        });

    setFiles(filesData || []);

    // PPM

    const { data: ppmResult } =
      await supabase
        .from("ppm_schedule")
        .select("*")
        .eq("device_code", code)
        .order("id", {
          ascending: false,
        });

    setPpmData(ppmResult || []);
  }

  if (!device) {

    return (
      <div className="p-10">
        جاري التحميل...
      </div>
    );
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
            mb-8
          "
        >

          ملف الجهاز

        </h1>

        {/* DEVICE INFO */}

        <div
          className="
            bg-white
            rounded-2xl
            p-6
            shadow
            mb-8
          "
        >

          <div
            className="
              grid
              grid-cols-2
              gap-6
            "
          >

            <div>

              <p className="text-gray-500">
                الكود
              </p>

              <h2
                className="
                  text-2xl
                  font-bold
                  text-blue-700
                "
              >

                {device.code}

              </h2>

            </div>

            <div>

              <p className="text-gray-500">
                اسم الجهاز
              </p>

              <h2
                className="
                  text-2xl
                  font-bold
                "
              >

                {device.name}

              </h2>

            </div>

            <div>

              <p className="text-gray-500">
                القسم
              </p>

              <h2
                className="
                  text-xl
                  font-bold
                "
              >

                {device.department}

              </h2>

            </div>

            <div>

              <p className="text-gray-500">
                الشركة المصنعة
              </p>

              <h2
                className="
                  text-xl
                  font-bold
                "
              >

                {device.manufacturer}

              </h2>

            </div>

            <div>

              <p className="text-gray-500">
                الرقم التسلسلي
              </p>

              <h2
                className="
                  text-xl
                  font-bold
                "
              >

                {device.serial_number}

              </h2>

            </div>

            <div>

              <p className="text-gray-500">
                الحالة
              </p>

              <h2
                className="
                  text-xl
                  font-bold
                  text-green-600
                "
              >

                {device.status}

              </h2>

            </div>

          </div>

        </div>

        {/* TABS */}

        <div
          className="
            grid
            grid-cols-2
            md:grid-cols-5
            gap-4
            mb-10
          "
        >

          <button
            onClick={() =>
              setActiveTab("ppm")
            }
            className={`
              rounded-2xl
              p-6
              text-white
              font-bold
              transition
              ${
                activeTab === "ppm"
                  ? "bg-green-700"
                  : "bg-green-500"
              }
            `}
          >

            PPM 🛡️

          </button>

          <button
            onClick={() =>
              setActiveTab("corrective")
            }
            className={`
              rounded-2xl
              p-6
              text-white
              font-bold
              transition
              ${
                activeTab === "corrective"
                  ? "bg-orange-700"
                  : "bg-orange-500"
              }
            `}
          >

            Corrective 🔧

          </button>

          <button
            onClick={() =>
              setActiveTab("files")
            }
            className={`
              rounded-2xl
              p-6
              text-white
              font-bold
              transition
              ${
                activeTab === "files"
                  ? "bg-blue-700"
                  : "bg-blue-500"
              }
            `}
          >

            Files 📁

          </button>

          <button
            onClick={() =>
              setActiveTab("activity")
            }
            className={`
              rounded-2xl
              p-6
              text-white
              font-bold
              transition
              ${
                activeTab === "activity"
                  ? "bg-purple-700"
                  : "bg-purple-500"
              }
            `}
          >

            Activity 📜

          </button>

          <button
            onClick={() =>
              setActiveTab("status")
            }
            className={`
              rounded-2xl
              p-6
              text-white
              font-bold
              transition
              ${
                activeTab === "status"
                  ? "bg-gray-700"
                  : "bg-gray-500"
              }
            `}
          >

            Status ✏️

          </button>

        </div>

        {/* CORRECTIVE */}

        {activeTab === "corrective" && (

          <div
            className="
              bg-white
              rounded-2xl
              p-6
              shadow
              mb-8
            "
          >

            <h2
              className="
                text-2xl
                font-bold
                mb-6
                text-orange-600
              "
            >

              Corrective History

            </h2>

            {correctives.length === 0 ? (

              <p>
                لا توجد صيانة تصحيحية
              </p>

            ) : (

              correctives.map((item) => (

                <div
                  key={item.id}
                  className="
                    border
                    rounded-xl
                    p-4
                    mb-4
                  "
                >

                  <p>
                    <strong>
                      المشكلة:
                    </strong>{" "}
                    {item.issue}
                  </p>

                  <p>
                    <strong>
                      الإجراء:
                    </strong>{" "}
                    {item.action_taken}
                  </p>

                  <p>
                    <strong>
                      المهندس:
                    </strong>{" "}
                    {item.engineer}
                  </p>

                  <p>
                    <strong>
                      التاريخ:
                    </strong>{" "}
                    {item.maintenance_date}
                  </p>

                  {item.file_url && (

                    <div className="mt-4">

                      <a
                        href={item.file_url}
                        target="_blank"
                        className="
                          bg-blue-600
                          text-white
                          px-4
                          py-2
                          rounded-lg
                          inline-block
                          hover:bg-blue-700
                        "
                      >

                        فتح الملف 📎

                      </a>

                    </div>

                  )}

                </div>

              ))

            )}

          </div>

        )}

        {/* ACTIVITY */}

        {activeTab === "activity" && (

          <div
            className="
              bg-white
              rounded-2xl
              p-6
              shadow
              mb-8
            "
          >

            <h2
              className="
                text-2xl
                font-bold
                mb-6
                text-purple-700
              "
            >

              Activity History

            </h2>

            {activities.length === 0 ? (

              <p>
                لا توجد أنشطة
              </p>

            ) : (

              activities.map((activity) => (

                <div
                  key={activity.id}
                  className="
                    border-b
                    py-3
                  "
                >

                  <p className="font-bold">
                    {activity.activity_type}
                  </p>

                  <p>
                    {activity.description}
                  </p>

                </div>

              ))

            )}

          </div>

        )}

        {/* FILES */}

        {activeTab === "files" && (

          <div
            className="
              bg-white
              rounded-2xl
              p-6
              shadow
              mb-8
            "
          >

            <h2
              className="
                text-2xl
                font-bold
                mb-6
                text-blue-700
              "
            >

              Files

            </h2>

            {files.length === 0 ? (

              <p>
                لا توجد ملفات
              </p>

            ) : (

              files.map((file) => (

                <div
                  key={file.id}
                  className="
                    border-b
                    py-3
                  "
                >

                  <a
                    href={file.file_url}
                    target="_blank"
                    className="
                      text-blue-700
                      font-bold
                      hover:underline
                    "
                  >

                    {file.file_name}

                  </a>

                </div>

              ))

            )}

          </div>

        )}

        {/* PPM */}

        {activeTab === "ppm" && (

          <div
            className="
              bg-white
              rounded-2xl
              p-6
              shadow
              mb-8
            "
          >

            <h2
              className="
                text-2xl
                font-bold
                mb-6
                text-green-700
              "
            >

              PPM History

            </h2>

            {ppmData.map((item) => (

              <div
                key={item.id}
                className="
                  border
                  rounded-xl
                  p-4
                  mb-4
                  flex
                  justify-between
                  items-center
                "
              >

                <h3
                  className="
                    text-xl
                    font-bold
                  "
                >

                  {item.ppm_month}

                </h3>

                {item.completed ? (

                  <span
                    className="
                      bg-green-100
                      text-green-700
                      px-4
                      py-2
                      rounded-xl
                      font-bold
                    "
                  >

                    Completed

                  </span>

                ) : (

                  <span
                    className="
                      bg-yellow-100
                      text-yellow-700
                      px-4
                      py-2
                      rounded-xl
                      font-bold
                    "
                  >

                    Pending

                  </span>

                )}

              </div>

            ))}

          </div>

        )}

        {/* STATUS */}

        {activeTab === "status" && (

          <div
            className="
              bg-white
              rounded-2xl
              p-6
              shadow
              mb-8
            "
          >

            <h2
              className="
                text-2xl
                font-bold
                mb-6
                text-gray-700
              "
            >

              Device Status

            </h2>

            <div
              className="
                text-2xl
                font-bold
                text-green-600
              "
            >

              {device.status}

            </div>

          </div>

        )}

      </main>

    </div>

  );
}