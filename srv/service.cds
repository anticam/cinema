using {cinema} from '../db/cinema';


service CatalogService {
    @odata.draft.enabled
    entity Movies as projection on cinema.Movies;
}
