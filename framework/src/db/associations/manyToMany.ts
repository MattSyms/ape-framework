import { oneToMany } from './oneToMany.js'
import type { Model, ModelStatic } from 'sequelize'

const manyToMany = (
  fkA: string,
  fkB: string,
  a: { model: ModelStatic<Model>, asOne: string, asMany: string },
  b: { model: ModelStatic<Model>, asOne: string, asMany: string },
  through: { model: ModelStatic<Model>, asMany: string },
): void => {
  a.model.belongsToMany(
    b.model,
    { through: through.model, foreignKey: fkA, otherKey: fkB, as: b.asMany },
  )

  b.model.belongsToMany(
    a.model,
    { through: through.model, foreignKey: fkB, otherKey: fkA, as: a.asMany },
  )

  oneToMany(fkA, a, through)
  oneToMany(fkB, b, through)
}

export {
  manyToMany,
}
