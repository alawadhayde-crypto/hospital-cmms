export default function Sidebar() {

  return (

    <aside
      className="
        w-72
        min-h-screen
        bg-blue-900
        text-white
        p-6
        flex
        flex-col
      "
    >

      <h2
        className="
          text-3xl
          font-bold
          mb-10
          text-center
        "
      >

        النظام الطبي

      </h2>

      <div className="space-y-4">

        <a
          href="/devices"
          className="
            flex
            items-center
            gap-3
            bg-blue-800
            hover:bg-blue-700
            transition
            p-4
            rounded-xl
            text-lg
            font-semibold
          "
        >

          <span>➕</span>

          <span>New Device</span>

        </a>

        <a
          href="/corrective"
          className="
            flex
            items-center
            gap-3
            bg-blue-800
            hover:bg-blue-700
            transition
            p-4
            rounded-xl
            text-lg
            font-semibold
          "
        >

          <span>🔧</span>

          <span>Corrective</span>

        </a>

        <a
          href="/training"
          className="
            flex
            items-center
            gap-3
            bg-blue-800
            hover:bg-blue-700
            transition
            p-4
            rounded-xl
            text-lg
            font-semibold
          "
        >

          <span>📚</span>

          <span>Training</span>

        </a>

        <a
          href="/ppm"
          className="
            flex
            items-center
            gap-3
            bg-blue-800
            hover:bg-blue-700
            transition
            p-4
            rounded-xl
            text-lg
            font-semibold
          "
        >

          <span>🛡️</span>

          <span>PPM</span>

        </a>

        <a
          href="/files"
          className="
            flex
            items-center
            gap-3
            bg-blue-800
            hover:bg-blue-700
            transition
            p-4
            rounded-xl
            text-lg
            font-semibold
          "
        >

          <span>📁</span>

          <span>Files</span>

        </a>

      </div>

    </aside>

  );
}