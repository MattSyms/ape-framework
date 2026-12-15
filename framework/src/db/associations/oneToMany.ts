import type { Model, ModelStatic } from 'sequelize'

const oneToMany = (
  fk: string,
  a: { model: ModelStatic<Model>, asOne: string },
  b: { model: ModelStatic<Model>, asMany: string },
): void => {
  a.model.hasMany(
    b.model,
    { foreignKey: fk, as: b.asMany },
  )

  b.model.belongsTo(
    a.model,
    { foreignKey: fk, as: a.asOne },
  )
}

export {
  oneToMany,
}
