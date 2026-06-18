import express from 'express'
const router = express.Router();

import comments from '../data/comments.js';
import error from '../utilities/error.js';

router("/")
.get((req, res) => {
    const links = [
        {
            href: "comments/:id",
            rel: ":id",
            type: "GET",
        },
    ];

    res.json({ comments, links})
})
// GET /comments
// Note that we do not have any comments data yet; that is okay! Make sure that 
// you create a place to store comments, but you do not need to populate that data.

export default comments;