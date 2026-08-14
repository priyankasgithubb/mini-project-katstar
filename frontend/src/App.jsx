import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function App() {
  const [a, sa] = useState('')
  const [b, sb] = useState('')
  const [c, sc] = useState(false)
  const [d, sd] = useState('')
  
  const [e, se] = useState('')
  const [f, sf] = useState([])
  const [g, sg] = useState([])
  const [h, sh] = useState('')
  const [i, si] = useState({})

  const jj = async (id) => {
    if(i[id]) return;
    let url = `https://www.omdbapi.com/?apikey=49b33f2d&i=${id}&plot=short`
    try {
      let res = await fetch(url)
      let data = await res.json()
      si(prev => ({...prev, [id]: data}))
    } catch(err){}
  }

  useEffect(() => {
    let x = localStorage.getItem('xz')
    if(x) {
      sa(x)
      sc(true)
      dd(x)
    }
  }, [])

  const dd = async (u) => {
    try {
      let req = await fetch('https://mini-project-katstar.onrender.com/dd', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ u: u })
      })

      let res = await req.json()

      if(res.f) {
        sg(res.f)
      }
    } catch(err){}
  }

  const aa = async () => {
    if (!a || !b) {
      sd('Please enter your username and password.')
      return
    }

    let req = await fetch('https://mini-project-katstar.onrender.com/aa', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ u: a, p: b })
    })

    let res = await req.json()

    if(res.z === 'yay') {
      sd('Registration successful! You can now log in.')
      sa('')
      sb('')
    } else {
      sd('An account with this username already exists.')
    }
  }

  const bb = async () => {
    if (!a || !b) {
      sd('Please enter your username and password.')
      return
    }

    let req = await fetch('https://mini-project-katstar.onrender.com/bb', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ u: a, p: b })
    })

    let res = await req.json()

    if(res.z === 'yes') {
      sc(true)
      sd('')
      localStorage.setItem('xz', a)

      if(res.f) {
        sg(res.f)
      }

      sa('')
      sb('')
    } else if(res.z === 'notfound') {
      sd('Account does not exist. Please register first.')
    } else {
      sd('Invalid username or password.')
    }
  }

  const cc = () => {
    sc(false)
    sa('')
    sb('')
    sg([])
    se('')
    sf([])
    sh('')
    si({})
    sd('')
    localStorage.removeItem('xz')
  }

  const kk = async (v, p) => {
    let url = `https://www.omdbapi.com/?apikey=49b33f2d&s=${v}`

    if (p) {
      url += `&type=${p}`
    }

    try {
      let req = await fetch(url)
      let res = await req.json()

      if(res.Search) {
        sf(res.Search)
      } else {
        sf([])
      }
    } catch(err){}
  }

  const ee = (ev) => {
    let val = ev.target.value
    se(val)
    kk(val, h)
  }

  const ff = (ev) => {
    let val = ev.target.value
    sh(val)
    kk(e, val)
  }

  const gg = () => {
    let arr = [...f]
    arr.sort((x,y) => x.Year - y.Year)
    sf(arr)
  }

  const hh = () => {
    let arr = [...f]
    arr.sort((x,y) => y.Year - x.Year)
    sf(arr)
  }

  const ii = async (m) => {
    let req = await fetch('https://mini-project-katstar.onrender.com/ii', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ u: a, m: m })
    })

    let res = await req.json()

    if(res.z === 'yes') {
      sg([...g, m])
    }
  }

  if (!c) {
    return (
      <BrowserRouter>
        <div>
          <Routes>

            <Route
              path="/register"
              element={
                <form>
                  <fieldset>
                    <legend>Register</legend>

                    <input
                      placeholder="username"
                      value={a}
                      onChange={ev => sa(ev.target.value)}
                    />

                    <input
                      placeholder="password"
                      type="password"
                      value={b}
                      onChange={ev => sb(ev.target.value)}
                    />

                    <button
                      type="button"
                      onClick={aa}
                    >
                      Register
                    </button>

                    <p>{d}</p>

                    <p style={{marginTop: '15px'}}>
                      <Link
                        to="/"
                        onClick={() => {
                          sa('')
                          sb('')
                          sd('')
                        }}
                        style={{color: '#ffcc00'}}
                      >
                        Go to Login
                      </Link>
                    </p>

                  </fieldset>
                </form>
              }
            />

            <Route
              path="*"
              element={
                <form>
                  <fieldset>
                    <legend>Login</legend>

                    <input
                      placeholder="username"
                      value={a}
                      onChange={ev => sa(ev.target.value)}
                    />

                    <input
                      placeholder="password"
                      type="password"
                      value={b}
                      onChange={ev => sb(ev.target.value)}
                    />

                    <button
                      type="button"
                      onClick={bb}
                    >
                      Login
                    </button>

                    <p>{d}</p>

                    <p style={{marginTop: '15px'}}>
                      <Link
                        to="/register"
                        onClick={() => {
                          sa('')
                          sb('')
                          sd('')
                        }}
                        style={{color: '#ffcc00'}}
                      >
                        Need an account? Register
                      </Link>
                    </p>

                  </fieldset>
                </form>
              }
            />

          </Routes>
        </div>
      </BrowserRouter>
    )
  }

  return (
    <BrowserRouter>
      <div>

        <nav className="nav-meow">
          <Link to="/">Search</Link>
          <Link to="/favs">Favorites</Link>
          <Link to="/about">About</Link>
          <button onClick={cc}>Logout</button>
        </nav>

        <Routes>

          <Route
            path="/"
            element={
              <>
                <form>
                  <fieldset>

                    <legend>Movie Website: Katstar</legend>

                    <label htmlFor="moviename">
                      Enter Movie Name to Search
                    </label>

                    <div style={{display: 'flex'}}>

                      <input
                        type="text"
                        name="moviename"
                        id="moviename"
                        value={e}
                        onChange={ee}
                      />

                      <select
                        value={h}
                        onChange={ff}
                        style={{
                          padding: '14px',
                          borderRadius: '8px',
                          border: 'none',
                          backgroundColor: '#292929',
                          color: 'white',
                          marginBottom: '10px',
                          marginLeft: '10px'
                        }}
                      >
                        <option value="">All</option>
                        <option value="movie">Movie</option>
                        <option value="series">Series</option>
                        <option value="episode">Episode</option>
                      </select>

                    </div>

                    <button
                      type="button"
                      onClick={gg}
                    >
                      SORT Year ASD
                    </button>

                    <button
                      type="button"
                      onClick={hh}
                    >
                      SORT Year DSC
                    </button>

                  </fieldset>
                </form>

                <div id="movie-container">

                  {f.map((x, y) => (

                    <div
                      key={y}
                      className="card"
                    >

                      <h2>{x.Title}</h2>

                      <img
                        src={x.Poster}
                        alt="poster"
                      />

                      <h3>
                        {x.Year} {x.Type}
                      </h3>

                      <div
                        style={{
                          display: 'flex',
                          gap: '10px'
                        }}
                      >

                        <button
                          onClick={() => ii(x)}
                          style={{
                            margin: '0 0 12px 12px'
                          }}
                        >
                          Save Fav
                        </button>

                        <button
                          onClick={() => jj(x.imdbID)}
                          style={{
                            margin: '0 12px 12px 0',
                            backgroundColor: '#333',
                            color: 'white'
                          }}
                        >
                          Get Info
                        </button>

                      </div>

                      {i[x.imdbID] && (

                        <div
                          style={{
                            padding: '0 12px 12px',
                            fontSize: '13px',
                            color: '#ccc'
                          }}
                        >

                          <p>
                            ⭐ <b>{i[x.imdbID].imdbRating}</b>/10
                          </p>

                          <p
                            style={{
                              marginTop: '5px',
                              lineHeight: '1.4'
                            }}
                          >
                            {i[x.imdbID].Plot}
                          </p>

                        </div>

                      )}

                    </div>

                  ))}

                </div>
              </>
            }
          />

          <Route
            path="/favs"
            element={
              <div>

                <h2
                  style={{
                    padding: '0 5%',
                    marginBottom: '20px'
                  }}
                >
                  My Favorite Movies
                </h2>

                <div id="movie-container">

                  {g.map((x, y) => (

                    <div
                      key={y}
                      className="card"
                    >

                      <h2>{x.Title}</h2>

                      <img
                        src={x.Poster}
                        alt="poster"
                      />

                      <h3>
                        {x.Year} {x.Type}
                      </h3>

                      <button
                        onClick={() => jj(x.imdbID)}
                        style={{
                          margin: '0 12px 12px',
                          backgroundColor: '#333',
                          color: 'white'
                        }}
                      >
                        Get Info
                      </button>

                      {i[x.imdbID] && (

                        <div
                          style={{
                            padding: '0 12px 12px',
                            fontSize: '13px',
                            color: '#ccc'
                          }}
                        >

                          <p>
                            ⭐ <b>{i[x.imdbID].imdbRating}</b>/10
                          </p>

                          <p
                            style={{
                              marginTop: '5px',
                              lineHeight: '1.4'
                            }}
                          >
                            {i[x.imdbID].Plot}
                          </p>

                        </div>

                      )}

                    </div>

                  ))}

                </div>

              </div>
            }
          />

          <Route
            path="/about"
            element={
              <div style={{padding: '0 5%'}}>

                <h2>About Katstar</h2>

                <p style={{marginTop: '15px'}}>
                  this is a cool movie site built by humans meow.
                  it has movies and stuff.
                </p>

              </div>
            }
          />

        </Routes>

      </div>
    </BrowserRouter>
  )
}

export default App