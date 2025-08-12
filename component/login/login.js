document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const username = document.querySelector('input[name="username"]').value;
    const password = document.querySelector('input[name="password"]').value;

    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://dummyjson.com/auth/login');
    xhr.setRequestHeader('Content-Type', 'application/json');
    // xhr.withCredentials = true;

    xhr.onload = function() {
        if (xhr.status >= 200 && xhr.status < 300) {
            const response = JSON.parse(xhr.responseText);
            localStorage.setItem('user', JSON.stringify(response));

            localStorage.setItem('accessToken', response.token);
              window.location.href = "Component/Dashboard/DashBoard.html";
             console.log("User data saved:", response);
        } else {
            let errorMsg = 'Login failed';
            try {
                const err = JSON.parse(xhr.responseText);
                errorMsg = err.message || errorMsg;
            } catch (e) {}
            alert(errorMsg);
        }
    };

    xhr.onerror = function() {
        alert('Something went wrong. Please try again.');
    };

    xhr.send(JSON.stringify({
        username: username,
        password: password,
        expiresInMins: 30
    }));
});
