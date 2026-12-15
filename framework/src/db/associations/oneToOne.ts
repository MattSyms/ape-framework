import type { Model, ModelStatic } from 'sequelize'

const oneToOne = (
  fk: string,
  a: { model: ModelStatic<Model>, asOne: string },
  b: { model: ModelStatic<Model>, asOne: string },
): void => {
  a.model.hasOne(
    b.model,
    { foreignKey: fk, as: b.asOne },
  )

  b.model.belongsTo(
    a.model,
    { foreignKey: fk, as: a.asOne },
  )
}

export {
  oneToOne,
}
