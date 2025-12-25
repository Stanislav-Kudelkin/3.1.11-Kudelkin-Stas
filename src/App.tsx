import { useEffect, useReducer } from 'react'
import './App.css'
import { User } from './types'

interface State {
  currentUser: User | null
  searchQuery: string
}

type Action =
  | { type: 'search'; username: string }
  | { type: 'user'; username: User | null }

const reducer = (state: State, action: Action) => {
  switch (action.type) {
    case 'search':
      return { ...state, searchQuery: action.username }
    case 'user':
      return { ...state, currentUser: action.username }
    default:
      return state
  }
}

const App = () => {
  const [state, dispatch] = useReducer(reducer, {
    currentUser: null,
    searchQuery: '',
  })
  const { searchQuery, currentUser } = state
  useEffect(() => {
    if (searchQuery.trim() === '') {
      dispatch({ type: 'user', username: null })
      return
    }
    const fetchFunc = async () => {
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users?username=${searchQuery}`
        )
        const resJson = await response.json()
        if (resJson[0]) {
          dispatch({ type: 'user', username: resJson[0] })
        } else {
          dispatch({ type: 'user', username: null })
        }
      } catch (e) {
        console.error('Fetch failed:', e)
      }
    }

    fetchFunc()
  }, [searchQuery])

  return (
    <div className="card">
      <input
        type="search"
        value={searchQuery}
        onChange={(e) => dispatch({ type: 'search', username: e.target.value })}
      />
      {currentUser ? (
        <div>
          <h3>{currentUser.name}</h3>
          <h3>{currentUser.username}</h3>
          <h3>{currentUser.email}</h3>
        </div>
      ) : (
        <p>No user found</p>
      )}
    </div>
  )
}

export default App
