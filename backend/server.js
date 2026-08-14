const a = require('express')
const b = require('cors')
const c = require('mongoose')

const d = a()

d.use(b())
d.use(a.json())

c.connect(process.env.MONGO_URL)

const e = new c.Schema({
    u: String,
    p: String,
    f: { type: Array, default: [] }
})

const f = c.model('f', e)

d.post('/aa', async (req, res) => {
    let x = req.body

    if (!x.u || !x.p) {
        res.status(400).json({ z: 'bad' })
        return
    }

    let y = await f.findOne({ u: x.u })

    if(y) {
        res.json({ z: 'no' })
        return
    }

    await f.create(x)

    res.json({ z: 'yay' })
})

d.post('/bb', async (req, res) => {
    let x = req.body

    if (!x.u || !x.p) {
        res.status(400).json({ z: 'no' })
        return
    }

    let y = await f.findOne({ u: x.u })

    if(!y) {
        res.json({ z: 'notfound' })
        return
    }

    if(y.p === x.p) {
        res.json({ z: 'yes', f: y.f })
    } else {
        res.json({ z: 'wrong' })
    }
})

d.post('/ii', async (req, res) => {
    let x = req.body

    let y = await f.findOne({ u: x.u })

    if(y) {
        y.f.push(x.m)
        await y.save()

        res.json({ z: 'yes' })
    } else {
        res.json({ z: 'no' })
    }
})

d.post('/dd', async (req, res) => {
    let x = req.body

    let y = await f.findOne({ u: x.u })

    if(y) {
        res.json({ f: y.f })
    } else {
        res.json({ f: [] })
    }
})

d.listen(process.env.PORT || 3001, () => {})