import { ENDPOINT } from "../common/requests";
import ContentRows from "../components/content-rows";

export default function Browse(){
    return <section>
        <ContentRows endpoint={ENDPOINT.MOVIES_POPULAR} title="Popular"/>
        <ContentRows endpoint={ENDPOINT.MOVIES_TOP_RATED} title="Top rated"/>
        <ContentRows endpoint={ENDPOINT.MOVIES_NOW_PLAYING} title="Now Playing"/>
    </section>
}