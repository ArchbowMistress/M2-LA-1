console.log("mmmmmm me tired");

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, 800 / 800, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize(800, 800);
document.body.appendChild( renderer.domElement );

//Initial Plane Size
let planeSize = 250;

let geometry = new THREE.PlaneGeometry( 150, 150 );
let material = new THREE.MeshBasicMaterial( {color: 0xffff00} );
let plane = new THREE.Mesh( geometry, material );
scene.add(plane);


//true = positive border reached
//false = negative border reached 
let x = false;
let y = false;


//new Plane Size Variable
let newPlane = Math.pow(planeSize, 1/1.2);

camera.position.z =1000;



function animate()
{
    //positive = right, up
    //negative = left, down

    if (x == false) // x-positive border
    {
        plane.position.x += Math.floor(Math.random() * 20) + 15;
        if (plane.position.x >= 700)
        {
            x = true;
            plane.geometry.dispose();
            plane.geometry = new THREE.PlaneGeometry(newPlane, newPlane)
            newPlane = Math.pow(newPlane, 1/1.1);
            console.log(newPlane);
            

            plane.material.dispose();
            plane.material = new THREE.MeshBasicMaterial( {color: 0xa3b8f} );


        }
    }
    else if (x == true) // x-negative border
    {
        plane.position.x -= Math.floor(Math.random() * 15) + 5;
        if (plane.position.x <= -700)
        {
            x = false;
            plane.geometry.dispose();
            plane.geometry = new THREE.PlaneGeometry(newPlane, newPlane)
            newPlane = Math.pow(newPlane, 1/1.1);
            console.log(newPlane);

            plane.material.dispose();
            plane.material = new THREE.MeshBasicMaterial( {color: 0x962015} );
        }
    }

    if (y == false) // y-positive border
    {
        plane.position.y += Math.floor(Math.random() * 10) + 5;
        if (plane.position.y >= 700)
        {
            y = true;
            plane.geometry.dispose();
            plane.geometry = new THREE.PlaneGeometry(newPlane, newPlane)
            newPlane = Math.pow(newPlane, 1/1.1);
            console.log(newPlane);

            plane.material.dispose();
            plane.material = new THREE.MeshBasicMaterial( {color: 0x31780d} );
        }
        
    }
    else if (y == true) // y-negative border
    {
        plane.position.y -= Math.floor(Math.random() * 20) + 10;
        if (plane.position.y <= -700)
        {
            y = false;
            plane.geometry.dispose();
            plane.geometry = new THREE.PlaneGeometry(newPlane, newPlane)
            newPlane = Math.pow(newPlane, 1/1.1);
            console.log(newPlane);

            plane.material.dispose();
            plane.material = new THREE.MeshBasicMaterial( {color: 0x6619a6} );
        }
    }

    renderer.render( scene, camera );
    
}

//animate
renderer.setAnimationLoop( animate );