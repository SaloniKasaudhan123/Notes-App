import Note from "../model/NoteModel.js";
import mongoose from "mongoose";

export const getNotes = async (req, res) => {
    try {
        const notes = await Note.find();
        res.status(200).json({
            success: true,
            data: notes
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err
        })
    }
};


export const addNotes = async (req, res) => {
    try {
        const { title, content } = req.body;
        
        if (!title || !content) {
            return res.status(400).json({
                success: false,
                message: "title and content required"
            })
        }
        await Note.create(req.body);

        res.status(201).json({
            success: true,
            message: "Notes added"
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err
        })
    }
};

export const getSingleNotes = async (req, res) => {
    try {
        const note = await Note.findById(
            req.params.id
        )

        res.status(200).json({
            success: true,
            data: note
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err
        })
    }
};

export const deleteNote = async (req, res) => {
    try {
        await Note.findByIdAndDelete(
            req.params.id
        )

        res.status(200).json({
            success: true,
            message: "Note Deleted Successfully"
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err
        })
    }

}

export const editNotes = async (req, res) => {
    try {
        if (!req.body.newTitle || !req.body.newContent) {
            return res.status(400).json({
                success: false,
                message: "title and content required"
            })
        }
        const note = await Note.findOneAndUpdate(
            { _id: req.params.id },
            {
                title: req.body.newTitle,
                content: req.body.newContent
            }
            , {
                returnDocument: "after"
            }
        )

        res.status(200).json({
            success: true,
            message: "Note Updated Successfully",
            data: note
        })
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err
        })
    }
}