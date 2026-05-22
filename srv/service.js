const cds = require('@sap/cds')

module.exports = class CatalogService extends cds.ApplicationService {
  init() {

    const { Movies } = cds.entities('CatalogService')

    this.before('CREATE', Movies.drafts, async (req) => {
      console.log('Before CREATE Movies.drafts', req.data)
      // req.reject(403, 'Forbidden to create drafts')
    })



    this.before('UPDATE', Movies.drafts, async (req) => {
      console.log('Before UPDATE Movies drafts', req.data)
      if (req.data.durationMinutes > 100) { 
        req.data.ticketPrice = 20.99; 
      }
    })

    this.after('READ', Movies, async (movies, req) => {
      console.log('After READ Movies', movies)
    })


    return super.init()
  }
}
