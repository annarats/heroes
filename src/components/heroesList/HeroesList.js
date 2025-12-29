import { useHttp } from "../../hooks/http.hook";
import { useEffect, useCallback, createRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CSSTransition, TransitionGroup } from "react-transition-group";

import {
	heroDeleted,
	fetchHeroes,
	filteredHeroesSelector,
} from "./heroesSlice";

import HeroesListItem from "../heroesListItem/HeroesListItem";
import Spinner from "../spinner/Spinner";

import "./heroesList.scss";

const duration = 300;

const HeroesList = () => {
	const filteredHeroes = useSelector(filteredHeroesSelector);
	const heroesLoadingStatus = useSelector(
		(state) => state.heroes.heroesLoadingStatus
	);
	const dispatch = useDispatch();
	const { request } = useHttp();

	useEffect(() => {
		dispatch(fetchHeroes());
		// eslint-disable-next-line
	}, []);

    const onDelete = useCallback(
		(id) => {
			request(`http://localhost:3001/heroes/${id}`, "DELETE")
				.then((data) => console.log(data, "Deleted"))
				.then(() => dispatch(heroDeleted(id)))
				.catch((err) => console.log(err));
			// eslint-disable-next-line
		},
		[request]
	);

	if (heroesLoadingStatus === "loading") {
		return <Spinner />;
	} else if (heroesLoadingStatus === "error") {
		return <h5 className="text-center mt-5">Ошибка загрузки</h5>;
	}

    const renderHeroesList = (arr) => {

        return arr.map(({id, ...props}) => {
            const nodeRef = createRef(null);
            
            return (
                <CSSTransition
                in={true}
                    key={id}        
                    timeout={duration}     
                    classNames="list"
                    unmountOnExit
                    nodeRef={nodeRef} 
                >
                    <div ref={nodeRef}>
                        <HeroesListItem
                        id={id}
                        {...props}
                        deleteHero={onDelete}
                    />
                    </div>
                    
                </CSSTransition>
            )
        })
    }

    const elements = renderHeroesList(filteredHeroes);
    if (filteredHeroes.length === 0) {
        return <h5 className="text-center mt-5">Героев пока нет</h5>;
    }
    return (
        
            <TransitionGroup component="ul">
                {elements}
            </TransitionGroup>
        
    )
}

export default HeroesList;