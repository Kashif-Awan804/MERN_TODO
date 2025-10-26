const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true, maxlength: 200 },
        description: { type: String, trim: true, default: '' },
        completed: { type: Boolean, default: false },
        dueDate: { type: Date, default: null },
    },
    {
        timestamps: true,
        collection: 'todos', // explicit collection name
        toJSON: {
            virtuals: true,
            transform: (doc, ret) => {
                ret.id = ret._id;
                delete ret._id;
                delete ret.__v;
            },
        },
    }
);

module.exports = mongoose.model('Todo', todoSchema);
