package com.krushit.moneymate.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.krushit.moneymate.entity.Profile;

public interface ProfileRepository extends JpaRepository<Profile, Long> {

    //select * from tbl_profiles where email = ?
    Optional<Profile> findByEmail(String email);

    //select * from tbl_profiles where activation_token = ?
    Optional<Profile> findByActivationToken(String activationToken);
}
