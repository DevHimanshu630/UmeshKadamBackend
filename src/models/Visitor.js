import mongoose from 'mongoose'

const VisitorSchema = new mongoose.Schema(
  {
    count: { type: Number, default: 0, required: true }
  },
  { timestamps: true }
)

// Static method to get or create the single counter document
VisitorSchema.statics.getCounter = async function() {
  let counter = await this.findOne()
  if (!counter) {
    counter = await this.create({ count: 0 })
  }
  return counter
}

export default mongoose.models.Visitor || mongoose.model('Visitor', VisitorSchema)

