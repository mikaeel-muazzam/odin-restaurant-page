import towerIMG from '../assets/tower.jpg'

class Aboutpage {
    constructor () {
        this.pageName = `About`
    }

    render () {
        console.log(`Attempting to render ${this.pageName}`)

        //query to get the parent div
        const content = document.querySelector(`#content`);

        //create the section divs
        const imgContainer = document.createElement(`div`);

        const sections = [i];
        sections.forEach((node) => node.classList = `section`) //give all the divs class 'section

        //append the section divs
        content.append(...sections);
    }
}

export default new Aboutpage ();