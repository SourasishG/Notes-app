import { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()

    if (title.trim() === '' || details.trim() === '') return

    const copyTask = [...task]
    copyTask.push({ title, details })

    setTask(copyTask)

    setTitle('')
    setDetails('')
  }

  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx, 1)
    setTask(copyTask)
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/desk.jpg')" }}
    >
      {/* Dark Overlay */}
      <div className="min-h-screen bg-black/40 lg:flex text-white">

        {/* LEFT SIDE */}

        <form
          onSubmit={submitHandler}
          className="lg:w-1/2 p-10 flex flex-col gap-4"
        >
          <h1 className="text-4xl font-bold mb-2">
            Add Notes
          </h1>
          <input
            type="text"
            placeholder="Enter Notes Heading"
            className="w-full px-5 py-2 border-2 rounded outline-none bg-transparent"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Write Details here"
            className="w-full h-40 px-5 py-2 border-2 rounded outline-none resize-none bg-transparent"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
          />
          <button
            className="hover:bg-gray-400 w-full py-2 rounded bg-white text-black font-semibold active:scale-95 transition"
          >
            Add Note
          </button>
        </form>

        {/* RIGHT SIDE */}

        <div className="lg:w-1/2 lg:border-l-2 border-white/40 p-10">
          <h1 className="text-4xl font-bold">
            Recent Notes
          </h1>
          <div className="flex flex-wrap gap-5 mt-6 overflow-y-auto max-h-[80vh] pr-2 pt-4">
            {task.map((elem, idx) => (
              <div
                key={idx}
                className="relative flex flex-col justify-between h-56 w-44 rounded-xl overflow-hidden bg-cover pt-9 pb-4 px-4 text-black
                bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]
                transition-all duration-300 ease-in-out
                hover:scale-105 hover:-translate-y-2
                hover:shadow-2xl"
              >
                <div className="flex-1 overflow-y-auto">
                  <h3 className="font-bold text-lg wrap-break-word">
                    {elem.title}
                  </h3>
                  <p className="mt-2 text-xs text-gray-700 wrap-break-word whitespace-pre-wrap">
                    {elem.details}
                  </p>
                </div>
                <button
                  onClick={() => deleteNote(idx)}
                  className="mt-3 w-full py-1 rounded bg-red-500 text-white text-xs font-bold cursor-pointer active:scale-90 hover:bg-red-300"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App