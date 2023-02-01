import { defineType } from 'sanity'

export default defineType({
  name: 'socialProof',
  title: 'Social Proof',
  type: 'object',
  fields: [
    {
      name: 'review',
      type: 'array',
      of: [
        {
          type: 'reference',
          to: [{ type: 'customerReview' }],
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
      customer0: 'customers.0.name',
      customer1: 'customers.1.name',
      customer2: 'customers.2.name',
    },
    prepare: ({ customer0, customer1, customer2 }) => {
      const customers = [customer0, customer1, customer2].filter(Boolean)
      const subtitle =
        customers.length > 0 ? `Reviews ${customers.join(', ')}` : ''
      const hasMoreCustomers = Boolean(customer2)
      return {
        title: `Social Proof`,
        subtitle: hasMoreCustomers ? `${subtitle}…` : subtitle,
      }
    },
  },
})
