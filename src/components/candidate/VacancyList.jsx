import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getVacancyById } from '../../services/vacancyService';
import { readList, setInList } from '../../services/vacancyLists';

export default function VacancyList({ listKey, action, empty }) {
  const [ids, setIds] = useState(() => readList(listKey));
  const [details, setDetails] = useState({});

  useEffect(() => {
    let active = true;
    readList(listKey).forEach((id) => {
      getVacancyById(id)
        .then((data) => active && setDetails((current) => ({ ...current, [id]: data })))
        .catch(() => active && setDetails((current) => ({ ...current, [id]: { title: 'Вакансія недоступна' } })));
    });
    return () => {
      active = false;
    };
  }, [listKey]);

  if (!ids.length) return empty;

  return ids.map((id) => (
    <article className="jobs-row" key={id}>
      <div>
        <Link to={`/jobs/${id}`}>{details[id]?.title ?? 'Завантаження…'}</Link>
        {[details[id]?.companyName, details[id]?.city].filter(Boolean).join(' · ')}
      </div>
      <button className="cd-button cd-button-ghost" type="button" onClick={() => setIds(setInList(listKey, id, false))}>
        {action}
      </button>
    </article>
  ));
}
