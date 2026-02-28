import { useEffect, useState } from 'react'

interface Profile {
  name: string
  role: string
  bio: string
  image: string
}

function App() {
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [form, setForm] = useState<Profile>({
    name: '',
    role: '',
    bio: '',
    image: '',
  })
  const [editIndex, setEditIndex] = useState<number | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('profiles')
    if (saved) setProfiles(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('profiles', JSON.stringify(profiles))
  }, [profiles])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = () => {
    if (Object.values(form).includes('')) {
      alert('Fill all fields')
      return
    }

    if (editIndex !== null) {
      const updated = [...profiles]
      updated[editIndex] = form
      setProfiles(updated)
      setEditIndex(null)
    } else {
      setProfiles([...profiles, form])
    }

    setForm({ name: '', role: '', bio: '', image: '' })
  }

  const handleEdit = (index: number) => {
    setForm(profiles[index])
    setEditIndex(index)
  }

  const handleDelete = (index: number) => {
    setProfiles(profiles.filter((_, i) => i !== index))
  }
  

  return (
    <div style={{ padding: 20 }}>
      <h1>User Profile Card Gallery</h1>

      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <input name="role" value={form.role} onChange={handleChange} placeholder="Role" />
      <textarea name="bio" value={form.bio} onChange={handleChange} placeholder="Bio" />
      <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" />

      <button onClick={handleSubmit}>
        {editIndex !== null ? 'Update Profile' : 'Add Profile'}
      </button>

      <hr />

      {profiles.map((p, i) => (
        <div key={i}>
          <img src={p.image} width={80} />
          <h3>{p.name}</h3>
          <p>{p.role}</p>
          <p>{p.bio}</p>
          <button onClick={() => handleEdit(i)}>Edit</button>
          <button onClick={() => handleDelete(i)}>Delete</button>
        </div>
      ))}
    </div>
  )
}

export default App