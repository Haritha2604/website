import countriesList from 'schemas/list/countriesList'
export default function Address() {
  return {
    name: 'address',
    title: 'Address',
    type: 'object',
    fields: [
      {
        name: 'address1',
        title: 'Address 1',
        type: 'string',
      },
      {
        name: 'address2',
        title: 'Address 2',
        type: 'string',
      },
      {
        name: 'city',
        title: 'City',
        type: 'string',
      },
      {
        name: 'state',
        title: 'State',
        type: 'string',
      },
      {
        name: 'zipCode',
        title: 'Zip Code',
        type: 'string',
      },
      {
        name: 'country',
        title: 'Country',
        type: 'string',
        options: {
          list: countriesList,
        },
      },
    ],
  }
}
