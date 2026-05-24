"use client";

import { useEffect, useState } from "react";

import Sidebar from "@/components/Sidebar";

import { supabase } from "@/lib/supabase";

export default function PPMPage() {

  const [ppmData, setPpmData] =
    useState<any[]>([]);

  const [selectedMonth, setSelectedMonth] =
    useState("");

  const [
    selectedDepartment,
    setSelectedDepartment,
  ] = useState("");

  const currentMonth =
    new Date().toLocaleString("en-US", {
      month: "long",
    });

  useEffect(() => {

    fetchPPM();

  }, []);

  async function fetchPPM() {

    const { data, error } =
      await supabase
        .from("ppm_schedule")
        .select("*");

    if (error) {

      console.log(error);

      return;
    }

    setPpmData(data || []);
  }

  function getStatus(item: any) {

    if (item.completed) {

      return {
        text: "Completed",
        color:
          "bg-green-100 text-green-700",
      };
    }

    const monthOrder = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];

    const currentIndex =
      monthOrder.indexOf(currentMonth);

    const itemIndex =
      monthOrder.indexOf(item.ppm_month);

    if (itemIndex < currentIndex) {

      return {
        text: "Overdue",
        color:
          "bg-red-100 text-red-700",
      };
    }

    return {
      text: "Pending",
      color:
        "bg-yellow-100 text-yellow-700",
    };
  }

  async function handleComplete(item: any) {

    await supabase
      .from("ppm_schedule")
      .update({
        completed: true,
      })
      .eq("id", item.id);

    await supabase
      .from("device_activity")
      .insert([
        {
          device_code:
            item.device_code,

          activity_type:
            "PPM Completed",

          description:
            `تم تنفيذ PPM لشهر ${item.ppm_month}`,
        },
      ]);

    fetchPPM();
  }

  const months = [
    "January",
    "April",
    "July",
    "November",
  ];

  const filteredDepartments =
    ppmData.filter(
      (item) =>
        item.ppm_month === selectedMonth
    );

  const uniqueDepartments = [
    ...new Set(
      filteredDepartments.map(
        (item) => item.department
      )
    ),
  ];

  const filteredDevices =
    ppmData.filter(
      (item) =>
        item.ppm_month ===
          selectedMonth &&
        item.department ===
          selectedDepartment
    );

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
            text-5xl
            font-bold
            text-blue-700
            mb-10
          "
        >

          الصيانة الوقائية PPM

        </h1>

        {/* Months */}

        {!selectedMonth && (

          <div
            className="
              grid
              grid-cols-2
              gap-6
            "
          >

            {months.map((month) => (

              <button
                key={month}
                onClick={() =>
                  setSelectedMonth(month)
                }
                className="
                  bg-blue-700
                  text-white
                  rounded-3xl
                  p-10
                  text-3xl
                  font-bold
                  hover:bg-blue-800
                  transition
                "
              >

                {month}

              </button>

            ))}

          </div>

        )}

        {/* Departments */}

        {selectedMonth &&
          !selectedDepartment && (

            <div>

              <button
                onClick={() =>
                  setSelectedMonth("")
                }
                className="
                  mb-6
                  bg-gray-700
                  text-white
                  px-4
                  py-2
                  rounded-xl
                "
              >

                ← رجوع

              </button>

              <h2
                className="
                  text-4xl
                  font-bold
                  text-blue-700
                  mb-8
                "
              >

                {selectedMonth}

              </h2>

              <div
                className="
                  grid
                  grid-cols-2
                  gap-6
                "
              >

                {uniqueDepartments.map(
                  (department: any) => (

                    <button
                      key={department}
                      onClick={() =>
                        setSelectedDepartment(
                          department
                        )
                      }
                      className="
                        bg-white
                        rounded-3xl
                        shadow
                        p-10
                        text-3xl
                        font-bold
                        hover:bg-blue-50
                        transition
                      "
                    >

                      {department}

                    </button>

                  )
                )}

              </div>

            </div>

          )}

        {/* Devices */}

        {selectedDepartment && (

          <div>

            <button
              onClick={() =>
                setSelectedDepartment("")
              }
              className="
                mb-6
                bg-gray-700
                text-white
                px-4
                py-2
                rounded-xl
              "
            >

              ← رجوع

            </button>

            <h2
              className="
                text-4xl
                font-bold
                text-blue-700
                mb-8
              "
            >

              {selectedDepartment}

            </h2>

            <div className="space-y-4">

              {filteredDevices.map(
                (item: any) => {

                  const status =
                    getStatus(item);

                  return (

                    <div
                      key={item.id}
                      className="
                        bg-white
                        rounded-3xl
                        shadow
                        p-6
                        flex
                        justify-between
                        items-center
                      "
                    >

                      <div>

                        <h3
                          className="
                            text-2xl
                            font-bold
                            text-blue-700
                          "
                        >

                          {
                            item.device_name
                          }

                        </h3>

                        <p
                          className="
                            text-gray-500
                            mt-1
                          "
                        >

                          {
                            item.device_code
                          }

                        </p>

                      </div>

                      <div
                        className="
                          flex
                          items-center
                          gap-4
                        "
                      >

                        {!item.completed && (

                          <button
                            onClick={() =>
                              handleComplete(
                                item
                              )
                            }
                            className="
                              bg-green-600
                              text-white
                              px-4
                              py-2
                              rounded-xl
                            "
                          >

                            ✔ Complete

                          </button>

                        )}

                        <div
                          className={`
                            px-5
                            py-2
                            rounded-xl
                            font-bold
                            ${status.color}
                          `}
                        >

                          {status.text}

                        </div>

                      </div>

                    </div>

                  );
                }
              )}

            </div>

          </div>

        )}

      </main>

    </div>
  );
}