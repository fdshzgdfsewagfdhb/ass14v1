// wall of imports
import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
import { getSortedPostsData } from '../lib/posts';
import Link from 'next/link';
import { getSortedPostsDataidea } from '../lib/posts-idea';
import { getSortedPostsDatanote } from '../lib/post-note';
//import Date from '../components/date';

// when this file is used the function Home is called 
export default function Home({ allPostsData, allPostsDataidea, allPostsDatanote }) {
// this is that is displayed on the home page of the website
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello, I'm Wyatt, I like computers, plants, and telling stories</p>
      </section>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>

        <h2 className={utilStyles.headingLg}>Stories</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/posts/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                {  <Date dateString={date} />  }
              </small>
            </li>
          ))}
        </ul>

        <h2 className={utilStyles.headingLg}>Author Notes</h2>
        <ul className={utilStyles.list}>
          {allPostsDatanote.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/note/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                {  <Date dateString={date} />  }
              </small>
            </li>
          ))}
        </ul>

        <h2 className={utilStyles.headingLg}>Ideas</h2>
        <ul className={utilStyles.list}>
          {allPostsDataidea.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
              <Link href={`/idea/${id}`}>{title}</Link>
              <br />
              <small className={utilStyles.lightText}>
                {  <Date dateString={date} />  }
              </small>
            </li>
          ))}
        </ul>


      </section>
    </Layout>
  );
}
// this gets the data that homes needs, i think
export async function getStaticProps() {
  const allPostsData = await getSortedPostsData();
  const allPostsDataidea = await getSortedPostsDataidea();
  const allPostsDatanote = await getSortedPostsDatanote();
  return {
    props: {
      allPostsData,
      allPostsDataidea,
      allPostsDatanote,
    },
    revalidate: 60
  };
}
