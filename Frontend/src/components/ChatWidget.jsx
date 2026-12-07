
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Loader2, Send, Sparkles, X } from 'lucide-react'
import { ChatApi } from '../api/endpoints'
import { errMsg } from '../api/client'

const STAFF_HINTS = [
  'Students named Ayush',
  'Students below 75% attendance',
  'Show students in class 1 and 2',
  'List all classes'
]

const STUDENT_HINTS = [
  'What is my attendance?',
  'Show my marks',
  'When is my next exam?'
]

function StudentLink({ student, onNavigate }) {
  return (
    <Link
      to={`/students/${student.id}`}
      onClick={onNavigate}
      className="chat-student-link"
    >
      {student.name}
    </Link>
  )
}

function StudentResults({ students, onNavigate }) {
  if (!students?.length) return null

  return (
    <div className="chat-results">
      <div className="chat-results-heading">
        Matching Students ({students.length})
      </div>

      <div className="chat-table-wrapper">
        <table className="chat-student-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Class</th>
              <th>Admission No.</th>
              <th>Attendance</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>
                  <StudentLink
                    student={student}
                    onNavigate={onNavigate}
                  />
                </td>

                <td>{student.className || 'N/A'}</td>
                <td>{student.admissionNo || 'N/A'}</td>

                <td>
                  {student.attendancePercent != null
                    ? `${student.attendancePercent}%`
                    : 'N/A'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function AttendanceResults({ records, onNavigate }) {
  if (!records?.length) return null

  return (
    <div className="chat-results">
      <div className="chat-results-heading">
        Attendance Records ({records.length})
      </div>

      <div className="chat-table-wrapper">
        <table className="chat-student-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Class</th>
              <th>Present</th>
              <th>Absent</th>
              <th>Total</th>
              <th>Attendance</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record, index) => {
              const student = record.student
              const attendance = record.attendance

              return (
                <tr key={`${student.id}-${index}`}>
                  <td>
                    <StudentLink
                      student={student}
                      onNavigate={onNavigate}
                    />
                  </td>

                  <td>{student.className || 'N/A'}</td>
                  <td>{attendance.attended}</td>
                  <td>{attendance.absent}</td>
                  <td>{attendance.total}</td>
                  <td>{attendance.percent}%</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function MarksResults({ records, onNavigate }) {
  if (!records?.length) return null

  return (
    <div className="chat-results">
      <div className="chat-results-heading">
        Examination Marks ({records.length})
      </div>

      <div className="chat-table-wrapper">
        <table className="chat-student-table">
          <thead>
            <tr>
              <th>Student</th>
              <th>Class</th>
              <th>Exam</th>
              <th>Subject</th>
              <th>Marks</th>
              <th>Percentage</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record, index) => {
              const student = record.student
              const mark = record.mark

              return (
                <tr key={`${student.id}-${mark.examId}-${index}`}>
                  <td>
                    <StudentLink
                      student={student}
                      onNavigate={onNavigate}
                    />
                  </td>

                  <td>{student.className || 'N/A'}</td>
                  <td>{mark.examName || 'N/A'}</td>
                  <td>{mark.subject || 'N/A'}</td>

                  <td>
                    {mark.marks}/{mark.maxMarks}
                  </td>

                  <td>{Number(record.percentage).toFixed(2)}%</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function DailyAttendanceResults({ records }) {
  if (!records?.length) return null

  return (
    <div className="chat-results">
      <div className="chat-results-heading">
        Daily Attendance Reports ({records.length} dates)
      </div>

      {records.map((report, index) => (
        <div
          key={`${report.className}-${report.date}-${index}`}
          className="chat-table-wrapper"
          style={{ marginBottom: '16px' }}
        >
          <div style={{ padding: '12px', fontWeight: 600 }}>
            {report.className} — {report.date}
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px',
              padding: '0 12px 12px'
            }}
          >
            <span>Present: {report.present}</span>
            <span>Absent: {report.absent}</span>
            <span>Late: {report.late}</span>
            <span>Unmarked: {report.unmarked}</span>
          </div>

          {report.students?.length > 0 && (
            <table className="chat-student-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Admission No.</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {report.students.map((student) => (
                  <tr key={student.studentId}>
                    <td>{student.name}</td>
                    <td>{student.admissionNo || 'N/A'}</td>
                    <td>{student.status || 'UNMARKED'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      ))}
    </div>
  )
}

export default function ChatWidget({ isStaff }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)

  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: isStaff
        ? 'Hi! Ask me about students, classes or attendance.'
        : 'Hi! Ask me about your attendance, marks or exams.'
    }
  ])

  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, busy, open])

  const send = async (question) => {
    const q = question.trim()

    if (!q || busy) return

    setText('')

    setMessages((m) => [
      ...m,
      { from: 'me', text: q }
    ])

    setBusy(true)

    try {
      const res = await ChatApi.ask(q, !isStaff)

      setMessages((m) => [
        ...m,
        {
          from: 'bot',
          text: res.reply,
          students: res.students || [],
          attendance: res.attendance || [],
          marks: res.marks || [],
          dailyAttendance: res.dailyAttendance || []
        }
      ])
    } catch (err) {
      setMessages((m) => [
        ...m,
        {
          from: 'bot',
          text: errMsg(err)
        }
      ])
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <button
        className="chat-fab no-print"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open assistant"
      >
        {open ? <X size={24} /> : <Sparkles size={24} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="chat-panel no-print"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.95 }}
          >
            <div className="chat-head">
              <span>EduCore Assistant</span>
              <span className="small">AI Assistant</span>
            </div>

            <div className="chat-body">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`chat-msg ${m.from}`}
                >
                  <div>{m.text}</div>

                  {isStaff && (
                    <>
                      {m.students?.length > 0 && (
                        <StudentResults
                          students={m.students}
                          onNavigate={() => setOpen(false)}
                        />
                      )}

                      {m.attendance?.length > 0 && (
                        <AttendanceResults
                          records={m.attendance}
                          onNavigate={() => setOpen(false)}
                        />
                      )}

                      {m.marks?.length > 0 && (
                        <MarksResults
                          records={m.marks}
                          onNavigate={() => setOpen(false)}
                        />
                      )}

                      {m.dailyAttendance?.length > 0 && (
                        <DailyAttendanceResults
                          records={m.dailyAttendance}
                        />
                      )}
                    </>
                  )}
                </div>
              ))}

              {busy && (
                <div className="chat-msg bot">
                  <Loader2 size={16} className="spin" />
                  Thinking...
                </div>
              )}

              <div ref={endRef} />
            </div>

            {messages.length === 1 && (
              <div className="chat-hints">
                {(isStaff ? STAFF_HINTS : STUDENT_HINTS).map((hint) => (
                  <button
                    key={hint}
                    className="chip"
                    onClick={() => send(hint)}
                  >
                    {hint}
                  </button>
                ))}
              </div>
            )}

            <form
              className="chat-foot"
              onSubmit={(e) => {
                e.preventDefault()
                send(text)
              }}
            >
              <input
                className="input"
                placeholder="Ask something..."
                value={text}
                maxLength={1000}
                onChange={(e) => setText(e.target.value)}
              />

              <button
                className="btn primary icon"
                disabled={busy || !text.trim()}
                aria-label="Send"
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
